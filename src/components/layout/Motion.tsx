'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/**
 * Motion layer. GSAP, ScrollTrigger and Lenis load after the page is interactive, never in the
 * critical path. Everything is skipped under prefers-reduced-motion. Only transform and opacity
 * (and clip-path) are animated. Pointer effects run on fine pointers only.
 */
export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    let dispose = () => {};
    let dead = false;

    const boot = async () => {
      const [{ gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
        import('lenis'),
      ]);
      if (dead) return;
      gsap.registerPlugin(ScrollTrigger);
      const cleanups: Array<() => void> = [];

      // Smooth scroll (fine pointers only; touch keeps native momentum).
      let lenis: InstanceType<typeof Lenis> | null = null;
      if (fine) {
        lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 });
        lenis.on('scroll', ScrollTrigger.update);
        const tick = (t: number) => lenis?.raf(t * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);
        cleanups.push(() => {
          gsap.ticker.remove(tick);
          lenis?.destroy();
        });
      }

      const ctx = gsap.context(() => {
        // Headings: every word drops in together, fast, each time the heading enters view.
        gsap.utils.toArray<HTMLElement>('[data-lines]').forEach((el) => {
          const text = el.textContent ?? '';
          if (!text.trim()) return;
          const units: Node[] = [];
          el.childNodes.forEach((n) => {
            if (n.nodeType === 3) {
              (n.textContent ?? '')
                .split(/\s+/)
                .filter(Boolean)
                .forEach((w) => units.push(document.createTextNode(w)));
            } else units.push(n);
          });
          el.setAttribute('aria-label', text.replace(/\s+/g, ' ').trim());
          el.textContent = '';
          const inners: HTMLElement[] = [];
          units.forEach((node, i) => {
            const mask = document.createElement('span');
            mask.setAttribute('aria-hidden', 'true');
            mask.style.cssText =
              'display:inline-block;overflow:hidden;vertical-align:top;padding:.04em 0 .16em;margin:-.04em 0 -.16em';
            const inner = document.createElement('span');
            inner.style.display = 'inline-block';
            inner.append(node);
            mask.append(inner);
            el.append(mask);
            if (i < units.length - 1) el.append(' ');
            inners.push(inner);
          });
          const drop = gsap.fromTo(
            inners,
            { yPercent: -125 },
            { yPercent: 0, duration: 0.6, ease: 'power3.out', paused: true },
          );
          ScrollTrigger.create({
            trigger: el,
            start: 'top 92%',
            end: 'bottom 8%',
            onEnter: () => drop.restart(),
            onEnterBack: () => drop.restart(),
            onLeave: () => drop.pause(0),
            onLeaveBack: () => drop.pause(0),
          });
        });

        // Rules draw themselves.
        gsap.utils.toArray<HTMLElement>('[data-rule]').forEach((el) => {
          gsap.from(el, {
            scaleX: 0,
            duration: 1.4,
            ease: 'expo.out',
            scrollTrigger: { trigger: el, start: 'top 92%', once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>('[data-ruled]').forEach((el) => {
          gsap.fromTo(
            el,
            { '--rs': 0 },
            {
              '--rs': 1,
              duration: 1.4,
              ease: 'expo.out',
              scrollTrigger: { trigger: el, start: 'top 92%', once: true },
            },
          );
        });

        // Image frames open like a blind, with a slow parallax inside.
        gsap.utils.toArray<HTMLElement>('[data-clip]').forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: 'inset(0 0 100% 0)' },
            {
              clipPath: 'inset(0 0 0% 0)',
              duration: 1.4,
              ease: 'expo.out',
              scrollTrigger: { trigger: el, start: 'top 85%', once: true },
            },
          );
          const img = el.querySelector('img');
          if (img) {
            gsap.fromTo(
              img,
              { yPercent: -7, scale: 1.16 },
              {
                yPercent: 7,
                scale: 1.16,
                ease: 'none',
                scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
              },
            );
          }
        });
      });
      cleanups.push(() => ctx.revert());

      // Magnetic buttons.
      if (fine) {
        gsap.utils.toArray<HTMLElement>('[data-magnetic]').forEach((el) => {
          const x = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
          const y = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
          const move = (e: PointerEvent) => {
            const r = el.getBoundingClientRect();
            x((e.clientX - (r.left + r.width / 2)) * 0.22);
            y((e.clientY - (r.top + r.height / 2)) * 0.3);
          };
          const leave = () => {
            x(0);
            y(0);
          };
          el.addEventListener('pointermove', move);
          el.addEventListener('pointerleave', leave);
          cleanups.push(() => {
            el.removeEventListener('pointermove', move);
            el.removeEventListener('pointerleave', leave);
          });
        });
      }

      // Hero stack: pointer tilt, hover separation, scroll turn.
      const hero = document.querySelector<HTMLElement>('[data-hero]');
      const scene = hero?.querySelector<HTMLElement>('[data-scene]');
      const stack = hero?.querySelector<HTMLElement>('[data-stack]');
      if (hero && scene && stack) {
        const s = { rx: 58, rz: -38, scroll: 0, spin: 0 };
        const apply = () => {
          stack.style.transform = `rotateX(${s.rx}deg) rotateZ(${s.rz + s.scroll * 28 + s.spin}deg)`;
        };
        let spinning = false;
        const spin = () => {
          if (spinning) return;
          spinning = true;
          scene.classList.add('is-spinning');
          gsap.to(s, {
            spin: s.spin + 360,
            duration: 2.4,
            ease: 'power3.inOut',
            onUpdate: apply,
            onComplete: () => {
              spinning = false;
              scene.classList.remove('is-spinning');
            },
          });
        };
        const every = gsap.delayedCall(9, function tick() {
          if (!document.hidden) spin();
          every.restart(true);
        });
        cleanups.push(() => every.kill());
        if (fine) {
          const onMove = (e: PointerEvent) => {
            const r = hero.getBoundingClientRect();
            const nx = (e.clientX - r.left) / r.width - 0.5;
            const ny = (e.clientY - r.top) / r.height - 0.5;
            gsap.to(s, {
              rx: 58 - ny * 12,
              rz: -38 + nx * 18,
              duration: 1.1,
              ease: 'power3.out',
              overwrite: 'auto',
              onUpdate: apply,
            });
          };
          hero.addEventListener('pointermove', onMove);
          const open = () => {
            gsap.to(scene, { '--sep': '66px', duration: 0.9, ease: 'expo.out' });
            spin();
          };
          const close = () => gsap.to(scene, { '--sep': '40px', duration: 0.9, ease: 'expo.out' });
          scene.addEventListener('pointerenter', open);
          scene.addEventListener('pointerleave', close);
          cleanups.push(() => {
            hero.removeEventListener('pointermove', onMove);
            scene.removeEventListener('pointerenter', open);
            scene.removeEventListener('pointerleave', close);
          });
        }
        const st = ScrollTrigger.create({
          trigger: hero,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
          onUpdate: (self) => {
            s.scroll = self.progress;
            apply();
          },
        });
        cleanups.push(() => st.kill());
      }

      // Marquee speeds up with scroll velocity, then settles.
      const tracks = Array.from(document.querySelectorAll<HTMLElement>('[data-marq] .marq-track'));
      if (tracks.length) {
        let last = window.scrollY;
        let boost = 0;
        const loop = () => {
          const y = window.scrollY;
          const v = Math.min(Math.abs(y - last), 80);
          last = y;
          boost += (v / 8 - boost) * 0.08;
          const rate = 1 + boost;
          tracks.forEach((t) => t.getAnimations().forEach((a) => (a.playbackRate = rate)));
        };
        gsap.ticker.add(loop);
        cleanups.push(() => gsap.ticker.remove(loop));
      }

      dispose = () => cleanups.forEach((fn) => fn());
    };

    // Start on the first interaction (or after a long fallback) so the libraries never compete
    // with the first load. The hero animates in pure CSS meanwhile.
    const events = ['pointermove', 'pointerdown', 'scroll', 'keydown', 'touchstart'] as const;
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      events.forEach((e) => window.removeEventListener(e, start));
      window.clearTimeout(timer);
      void boot();
    };
    events.forEach((e) => window.addEventListener(e, start, { passive: true, once: true }));
    const timer = window.setTimeout(start, 9000);

    return () => {
      dead = true;
      window.clearTimeout(timer);
      events.forEach((e) => window.removeEventListener(e, start));
      dispose();
    };
  }, [pathname]);

  return <div className="progress" aria-hidden="true" />;
}
