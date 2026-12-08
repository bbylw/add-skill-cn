import type { SVGProps } from 'react';

/**
 * 与 app/icon.svg（favicon）同款的品牌标识：深色圆角底 + 青→琥珀渐变八芒星。
 */
export function LogoMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" {...props}>
      <defs>
        <linearGradient
          id="skills-logo-spark"
          x1="14"
          y1="12"
          x2="50"
          y2="52"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#7DF9FF" />
          <stop offset="0.45" stopColor="#00E5FF" />
          <stop offset="1" stopColor="#FFB000" />
        </linearGradient>
        <linearGradient
          id="skills-logo-edge"
          x1="0"
          y1="0"
          x2="64"
          y2="64"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FFFFFF" stopOpacity="0.28" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.04" />
        </linearGradient>
      </defs>

      <rect width="64" height="64" rx="15" fill="#08080A" />
      <g fill="none" stroke="url(#skills-logo-spark)" strokeWidth="5.5" strokeLinecap="round">
        <path d="M32 12.5v39" />
        <path d="M12.5 32h39" />
        <path d="M18.2 18.2l27.6 27.6" />
        <path d="M45.8 18.2L18.2 45.8" />
      </g>
      <circle cx="32" cy="32" r="4.4" fill="#08080A" />
      <circle cx="32" cy="32" r="1.9" fill="#FFB000" />
      <rect
        x="1.25"
        y="1.25"
        width="61.5"
        height="61.5"
        rx="13.75"
        fill="none"
        stroke="url(#skills-logo-edge)"
        strokeWidth="1.5"
      />
    </svg>
  );
}
