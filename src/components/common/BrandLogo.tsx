
interface BrandLogoProps {
  size?: number;
}

export function BrandLogo({ size = 40 }: BrandLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="ProManage"
    >
      <defs>
        <linearGradient
          id="promanage-mark"
          x1="5"
          y1="44"
          x2="42"
          y2="4"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#2563EB" />
          <stop offset="1" stopColor="#22D3EE" />
        </linearGradient>
      </defs>

      {/* Long, bold vertical stem */}
      <path
        d="M8 44L17 7"
        stroke="url(#promanage-mark)"
        strokeWidth="6"
        strokeLinecap="round"
      />

      {/* Bold upper bowl of P */}
      <path
        d="M17 7H31C39 7 43 12 41 20C39 28 34 31 26 31H15"
        stroke="url(#promanage-mark)"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Inner horizontal detail */}
      <path
        d="M12 37H28"
        stroke="url(#promanage-mark)"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}
