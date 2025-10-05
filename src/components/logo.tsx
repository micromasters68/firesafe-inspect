import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M10.4 4.2c.2-1.2 1.2-2.2 2.4-2.2s2.2 1 2.4 2.2" />
      <path d="M12.4 4.2c.1.3.2.7.2 1.1 0 1.5-1.3 2.7-2.7 2.7S7.2 6.8 7.2 5.3c0-.4.1-.8.2-1.1" />
      <path d="M14.5 9.5c.2.2.4.4.6.6" />
      <path d="M12.8 12.8a5.5 5.5 0 0 0-5.6 0" />
      <path d="M17 17a5.5 5.5 0 0 0-10 0" />
      <path d="M14 22V12" />
      <path d="M10 22V12" />
    </svg>
  );
}
