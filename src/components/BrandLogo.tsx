import React from 'react';

interface BrandLogoProps {
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ className = 'w-9 h-9' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${className} shrink-0`}
    aria-label="Shariful Rayhan Logo"
  >
    <defs>
      <linearGradient id="sr-brand-bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#8F1265" />
        <stop offset="100%" stopColor="#4A0834" />
      </linearGradient>
      <linearGradient id="sr-brand-s" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="100%" stopColor="#F5B5E0" />
      </linearGradient>
    </defs>
    <rect width="64" height="64" rx="16" fill="url(#sr-brand-bg)" />
    <rect
      x="3"
      y="3"
      width="58"
      height="58"
      rx="13"
      stroke="#FFFFFF"
      strokeOpacity="0.2"
      strokeWidth="1.2"
    />
    <path
      d="M27.5 22.5c-1-3-4-4.5-7.5-4.5-4.2 0-6.8 2.2-6.8 5.2 0 3.7 3.8 5.2 8.2 6.8 4.4 1.6 7.3 3.4 7.3 7.6 0 4.4-3.4 7.4-8.7 7.4-4.2 0-7.2-1.8-8.2-5.2"
      stroke="url(#sr-brand-s)"
      strokeWidth="4.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M35.5 44.5V18h8.8c4.4 0 7.2 2.4 7.2 6.3 0 3.8-2.8 6.2-7.2 6.2h-8.8M43.2 30.5l8.3 14"
      stroke="#FFFFFF"
      strokeWidth="4.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="52" cy="12" r="3.2" fill="#45B98B" stroke="#4A0834" strokeWidth="1.5" />
  </svg>
);
