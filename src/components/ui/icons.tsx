import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

function Base(props: IconProps) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    />
  );
}

export const InfoIcon = (p: IconProps) => (
  <Base {...p}>
    <circle cx="10" cy="10" r="8" />
    <path d="M10 9v5M10 6.25h.01" />
  </Base>
);
export const CheckIcon = (p: IconProps) => (
  <Base {...p}>
    <circle cx="10" cy="10" r="8" />
    <path d="m6.5 10.25 2.25 2.25 4.75-5" />
  </Base>
);
export const WarningIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M10 2.5 18 16.5H2L10 2.5Z" />
    <path d="M10 8v4M10 14.25h.01" />
  </Base>
);
export const ErrorIcon = (p: IconProps) => (
  <Base {...p}>
    <circle cx="10" cy="10" r="8" />
    <path d="M7.25 7.25l5.5 5.5M12.75 7.25l-5.5 5.5" />
  </Base>
);
export const CloseIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M5 5l10 10M15 5L5 15" />
  </Base>
);
export const TickIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="m4.5 10.5 3.5 3.5 7.5-8" />
  </Base>
);
