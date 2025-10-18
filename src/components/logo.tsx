import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 100 100" 
      width="100" 
      height="100"
      {...props}
    >
      <defs>
        <linearGradient id="flameGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style={{stopColor: '#FF4E50', stopOpacity: 1}} />
          <stop offset="100%" style={{stopColor: '#F9D423', stopOpacity: 1}} />
        </linearGradient>
      </defs>
      <path 
        d="M50 5 C 15 15, 15 80, 50 95 C 85 80, 85 15, 50 5 Z" 
        fill="#FFFFFF" 
        stroke="hsl(var(--ring))" 
        strokeWidth="2"
      />
      <circle 
        cx="50" 
        cy="45" 
        r="20" 
        stroke="hsl(var(--ring))" 
        strokeWidth="4" 
        fill="none" 
      />
      <path 
        d="M48,55 C45,50 45,40 50,35 C55,40 55,50 52,55 C58,50 50,25 50,25 C50,25 42,50 48,55Z" 
        fill="hsl(var(--primary))"
      />
       <line 
        x1="35" 
        y1="60" 
        x2="20" 
        y2="75" 
        stroke="hsl(var(--ring))" 
        strokeWidth="6" 
        strokeLinecap="round"
      />
    </svg>
  );
}
