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
    // Phones and touch screens get a lighter page: no heading drops, parallax or automatic spin.
    const lite = window.matchMedia('(max-width: 767px), (hover: none)').matches;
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

      if (!lite) {
        document.documentElement.classList.add('drop-ready');
        cleanups.push(() => document.documentElement.classList.remove('drop-ready'));
      }

      const ctx = gsap.context(() => {
        // Headings: letters drop in once per page load, the first time the heading comes into view,
        // and stay put afterwards. The hero headline keeps its own behaviour (see below).
        if (!lite)
          gsap.utils.toArray<HTMLElement>('[data-drop]').forEach((el) => {
            if (!el.closest('[data-hero]')) {
              ScrollTrigger.create({
                trigger: el,
                start: 'top 92%',
                once: true,
                onEnter: () => el.classList.add('drop-run'),
              });
              return;
            }
            // The hero headline already played in CSS on load, so its first play is skipped.
            const r = el.getBoundingClientRect();
            let skipFirst =
              el.classList.contains('drop-run') &&
              r.top < window.innerHeight * 0.92 &&
              r.bottom > 0;
            const play = () => {
              if (skipFirst) {
                skipFirst = false;
                return;
              }
              el.classList.remove('drop-run');
              void el.offsetWidth;
              el.classList.add('drop-run');
            };
            const reset = () => {
              skipFirst = false;
              el.classList.remove('drop-run');
            };
            ScrollTrigger.create({
              trigger: el,
              start: 'top 92%',
              end: 'bottom 8%',
              onEnter: play,
              onEnterBack: play,
              onLeave: reset,
              onLeaveBack: reset,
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
          if (img && fine && !lite) {
            gsap.fromTo(
              img,
              { yPercent: -4, scale: 1.08 },
              {
                yPercent: 4,
                scale: 1.08,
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
        const s = { rx: 58, rz: -38, scroll: 0, spin: 0, scale: 1 };
        const labels = Array.from(scene.querySelectorAll<HTMLElement>('.stack-label'));
        const corners = Array.from(scene.querySelectorAll<HTMLElement>('.corner'));
        const apply = () => {
          stack.style.transform = `rotateX(${s.rx}deg) rotateZ(${s.rz + s.scroll * 28 + s.spin}deg) scale(${s.scale})`;
        };
        // Labels follow the real projected corner of each layer, every frame, so they always point at it.
        const place = () => {
          labels.forEach((l, i) => {
            const c = corners[i];
            const parent = l.parentElement;
            if (!c || !parent) return;
            const cr = c.getBoundingClientRect();
            const pr = parent.getBoundingClientRect();
            l.style.left = `${cr.left - pr.left}px`;
            l.style.top = `${cr.top - pr.top}px`;
          });
        };
        gsap.ticker.add(place);
        cleanups.push(() => gsap.ticker.remove(place));

        let hovering = false;
        let spinning = false;
        const restSep = () => (hovering ? '66px' : '40px');
        // Expand the layers, turn the whole stack a full circle while expanded, then settle.
        const spin = () => {
          if (spinning) return;
          spinning = true;
          const tl = gsap.timeline({
            onComplete: () => {
              spinning = false;
              scene.classList.remove('is-spinning');
            },
          });
          tl.to(scene, { '--sep': '92px', duration: 0.9, ease: 'power3.out' })
            .add(() => scene.classList.add('is-spinning'))
            .to(s, { spin: s.spin + 360, duration: 2.8, ease: 'power2.inOut', onUpdate: apply })
            .to(
              s,
              {
                scale: 1.07,
                duration: 1.2,
                ease: 'sine.inOut',
                yoyo: true,
                repeat: 1,
                onUpdate: apply,
              },
              '<',
            )
            .add(() => scene.classList.remove('is-spinning'))
            .add(() => {
              gsap.to(scene, { '--sep': restSep(), duration: 1, ease: 'expo.inOut' });
            });
        };
        if (fine && !lite) {
          const every = gsap.delayedCall(9, function tick() {
            if (!document.hidden) spin();
            every.restart(true);
          });
          cleanups.push(() => every.kill());
        }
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
            hovering = true;
            if (spinning) return;
            spin();
          };
          const close = () => {
            hovering = false;
            if (!spinning) gsap.to(scene, { '--sep': '40px', duration: 0.9, ease: 'expo.out' });
          };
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
