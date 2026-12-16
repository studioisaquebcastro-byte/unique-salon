import React from 'react';

interface BrandLogoProps {
  size?: number;
  className?: string;
}

/**
 * Emblema vetorial fiel ao logo oficial da Unique Salon:
 * Círculo marfim/branco, duplo anel dourado metálico, monograma serifado "U"
 * e tipografia em arco "UNIQUE SALON" / "CABELEIREIRO & ESTÉTICA".
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 56, className = '' }) => {
  const id = React.useId().replace(/:/g, '');

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Unique Salon — Cabeleireiro & Estética"
    >
      <defs>
        <linearGradient id={`gold-ring-${id}`} x1="15" y1="15" x2="185" y2="185" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E6CC8C" />
          <stop offset="35%" stopColor="#C5A059" />
          <stop offset="68%" stopColor="#9D7A36" />
          <stop offset="100%" stopColor="#E3C784" />
        </linearGradient>

        <linearGradient id={`gold-u-${id}`} x1="65" y1="55" x2="135" y2="145" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D7B773" />
          <stop offset="50%" stopColor="#B89146" />
          <stop offset="100%" stopColor="#8F6D2C" />
        </linearGradient>

        <path id={`top-arc-${id}`} d="M 32,100 A 68,68 0 1,1 168,100" />
        <path id={`bottom-arc-${id}`} d="M 28,100 A 72,72 0 1,0 172,100" />
      </defs>

      {/* Base circular marfim */}
      <circle cx="100" cy="100" r="96" fill="#FFFEFB" />

      {/* Duplo anel dourado metálico */}
      <circle cx="100" cy="100" r="93" stroke={`url(#gold-ring-${id})`} strokeWidth="4.2" />
      <circle cx="100" cy="100" r="85.5" stroke={`url(#gold-ring-${id})`} strokeWidth="1.6" />

      {/* Arco superior: UNIQUE SALON */}
      <text
        fill="#A8843F"
        fontSize="12.5"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontWeight="600"
        letterSpacing="3.4"
      >
        <textPath href={`#top-arc-${id}`} startOffset="50%" textAnchor="middle">
          UNIQUE SALON
        </textPath>
      </text>

      {/* Arco inferior: CABELEIREIRO & ESTÉTICA */}
      <text
        fill="#A8843F"
        fontSize="10.2"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontWeight="500"
        letterSpacing="2.1"
      >
        <textPath href={`#bottom-arc-${id}`} startOffset="50%" textAnchor="middle">
          CABELEIREIRO &amp; ESTÉTICA
        </textPath>
      </text>

      {/* Monograma U serifado clássico */}
      <text
        x="100"
        y="129"
        textAnchor="middle"
        fill={`url(#gold-u-${id})`}
        fontFamily="Cormorant Garamond, Georgia, serif"
        fontSize="94"
        fontWeight="500"
      >
        U
      </text>
    </svg>
  );
};
