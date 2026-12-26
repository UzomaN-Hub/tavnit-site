import type { ElementType, ReactNode } from 'react';

/** Fluid side margins (about 124px at 1440 wide) and a max content width of 1320px. */
export function Container({
  children,
  className = '',
  as: Tag = 'div',
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
}) {
  return <Tag className={`wrap ${className}`}>{children}</Tag>;
}
