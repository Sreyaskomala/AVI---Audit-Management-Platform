import React from 'react';

export const Logo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 215 60" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    {/* Stylized Aviation Wing Icon */}
    <path d="M12 45 C 12 45, 32 10, 72 10 L 88 10 L 52 45 Z" fill="#0284c7" />
    <path d="M28 45 C 28 45, 43 24, 68 24 L 78 24 L 58 45 Z" fill="#38bdf8" />
    <circle cx="83" cy="14.5" r="2.8" fill="#f59e0b" />

    {/* Brand Text */}
    <text
      x="92"
      y="39"
      fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
      fontWeight="800"
      fontSize="33"
      fill="currentColor"
      letterSpacing="-1"
    >
      AVI
    </text>
    <text
      x="93"
      y="52"
      fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
      fontWeight="700"
      fontSize="9.5"
      fill="#0284c7"
      letterSpacing="1.6"
    >
      AMS.AVIINDIA.IN
    </text>
  </svg>
);
