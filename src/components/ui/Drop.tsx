import type { CSSProperties, ElementType } from 'react';

/**
 * Heading text where every letter drops into place, almost together and fast. The markup is made on
 * the server and animated in CSS, so it plays on load without waiting for any script. Motion.tsx
 * replays it each time the heading scrolls back into view. Screen readers get the plain text.
 */
export function DropText({ text, offset = 0 }: { text: string; offset?: number }) {
  let n = offset;
  const words = text.split(' ');
  return (
    <span aria-hidden="true">
      {words.map((w, wi) => (
        <span key={`${w}-${wi}`}>
          <span className="drop-word">
            {Array.from(w).map((ch, ci) => (
              <span key={ci} className="drop-char" style={{ '--c': n++ } as CSSProperties}>
                {ch}
              </span>
            ))}
          </span>
          {wi < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </span>
  );
}

export function Drop({
  as: Tag = 'span',
  text,
  className = '',
  id,
}: {
  as?: ElementType;
  text: string;
  className?: string;
  id?: string;
}) {
  return (
    <Tag id={id} className={`${className} drop-run`} data-drop>
      <span className="sr-only">{text}</span>
      <DropText text={text} />
    </Tag>
  );
}
