import type { ElementType, ReactNode } from 'react';

export function Container({
  children,
  className = '',
  as: Tag = 'div',
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
}) {
  return (
    <Tag className={`mx-auto w-full max-w-[1280px] px-6 lg:px-8 ${className}`}>{children}</Tag>
  );
}
