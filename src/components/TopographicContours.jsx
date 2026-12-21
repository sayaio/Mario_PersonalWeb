export default function TopographicContours({ variant = 'light' }) {
  const strokeColor = variant === 'dark' ? '#F4F3EF' : '#0B1026';

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.055]"
      preserveAspectRatio="xMidYMid slice"
      viewBox="0 0 1440 800"
      fill="none"
    >
      <path
        d="M-80 120C140 40 310 210 520 150C740 85 880 -20 1120 75C1300 145 1410 85 1520 40"
        stroke={strokeColor}
        strokeWidth="1.2"
      />
      <path
        d="M-80 210C160 120 340 285 565 215C790 145 930 45 1170 145C1345 218 1435 160 1520 115"
        stroke={strokeColor}
        strokeWidth="1.2"
      />
      <path
        d="M-80 310C180 225 365 385 610 300C840 220 990 135 1230 230C1380 290 1455 245 1520 205"
        stroke={strokeColor}
        strokeWidth="1.2"
      />
      <path
        d="M-80 430C170 350 390 480 640 400C890 320 1045 245 1270 345C1400 400 1470 365 1520 330"
        stroke={strokeColor}
        strokeWidth="1.2"
      />
      <path
        d="M-80 560C190 470 415 595 680 510C940 425 1105 360 1310 465C1420 520 1480 485 1520 455"
        stroke={strokeColor}
        strokeWidth="1.2"
      />
      <path
        d="M-80 690C210 595 455 710 725 630C975 555 1140 490 1355 595C1445 640 1490 610 1520 580"
        stroke={strokeColor}
        strokeWidth="1.2"
      />
      <ellipse
        cx="1160"
        cy="260"
        rx="210"
        ry="120"
        transform="rotate(-14 1160 260)"
        stroke={strokeColor}
        strokeWidth="1.1"
      />
      <ellipse
        cx="1160"
        cy="260"
        rx="135"
        ry="75"
        transform="rotate(-14 1160 260)"
        stroke={strokeColor}
        strokeWidth="1.1"
      />
      <ellipse
        cx="260"
        cy="540"
        rx="240"
        ry="130"
        transform="rotate(12 260 540)"
        stroke={strokeColor}
        strokeWidth="1.1"
      />
    </svg>
  );
}
