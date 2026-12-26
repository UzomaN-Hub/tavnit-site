import type { CSSProperties, ElementType } from 'react';

/**
 * Heading text where every letter drops into place, almost together and fast. The markup is made on
 * the server and animated in CSS. The hero headline plays on load; the others play (and replay) each
 * time they scroll into view, started by Motion.tsx. With scripting off they simply show. Screen readers get the plain text.
 */
export function DropText({
  text,
  offset = 0,
  by = 'letter',
}: {
  text: string;
  offset?: number;
  /** Smaller titles drop whole words, which keeps the page light. */
  by?: 'letter' | 'word';
}) {
  let n = offset;
  const words = text.split(' ');
  return (
    <span aria-hidden="true">
      {words.map((w, wi) => (
        <span key={`${w}-${wi}`}>
          <span className="drop-word">
            {(by === 'word' ? [w] : Array.from(w)).map((ch, ci) => (
              <span
                key={ci}
                className="drop-char"
                style={{ '--c': (n += by === 'word' ? 4 : 1) } as CSSProperties}
              >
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
  by = 'letter',
}: {
  as?: ElementType;
  text: string;
  className?: string;
  id?: string;
  by?: 'letter' | 'word';
}) {
  return (
    <Tag id={id} className={className} data-drop>
      <span className="sr-only">{text}</span>
      <DropText text={text} by={by} />
    </Tag>
  );
}
