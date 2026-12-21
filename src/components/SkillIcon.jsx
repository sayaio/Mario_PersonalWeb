import {
  siC,
  siCplusplus,
  siCoreldraw,
  siCss,
  siDocker,
  siFigma,
  siGit,
  siGithub,
  siGo,
  siHtml5,
  siJavascript,
  siLaravel,
  siMysql,
  siPhp,
  siPostman,
  siPython,
  siRailway,
  siReact,
  siSupabase,
  siVercel,
} from 'simple-icons';

const SIMPLE_ICON_MAP = {
  Python: { icon: siPython, color: '#3776AB' },
  HTML5: { icon: siHtml5, color: '#E34F26' },
  CSS3: { icon: siCss, color: '#1572B6' },
  PHP: { icon: siPhp, color: '#5A619E' },
  Golang: { icon: siGo, color: '#0093B8' },
  C: { icon: siC, color: '#283593' },
  'C++': { icon: siCplusplus, color: '#00599C' },
  Figma: { icon: siFigma, color: '#F24E1E' },
  Postman: { icon: siPostman, color: '#FF6C37' },
  Git: { icon: siGit, color: '#F03C2E' },
  GitHub: { icon: siGithub, color: '#0B1026' },
  MySQL: { icon: siMysql, color: '#00618A' },
  Supabase: { icon: siSupabase, color: '#199A63' },
  Docker: { icon: siDocker, color: '#1D63ED' },
  Vercel: { icon: siVercel, color: '#0B1026' },
  Railway: { icon: siRailway, color: '#0B1026' },
  'React Native': { icon: siReact, color: '#087EA4' },
  Laravel: { icon: siLaravel, color: '#FF2D20' },
  CorelDRAW: { icon: siCoreldraw, color: '#008938' },
};

function CustomAppIcon({ name, className = '' }) {
  switch (name) {
    case 'JavaScript':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#F7DF1E" />
          <path d={siJavascript.path} fill="#0B1026" transform="translate(2.5 2.5) scale(0.79)" />
        </svg>
      );

    case 'SQL':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6" rx="8" ry="3.2" fill="#0A7A8C" fillOpacity="0.16" stroke="#0A7A8C" strokeWidth="1.8" />
          <path d="M4 6v6c0 1.77 3.58 3.2 8 3.2s8-1.43 8-3.2V6" stroke="#0A7A8C" strokeWidth="1.8" />
          <path d="M4 12v6c0 1.77 3.58 3.2 8 3.2s8-1.43 8-3.2v-6" stroke="#0A7A8C" strokeWidth="1.8" />
        </svg>
      );

    case 'Adobe Photoshop':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4.5" fill="#001E36" stroke="#31A8FF" strokeWidth="1.2" />
          <text
            x="12"
            y="15.5"
            textAnchor="middle"
            fill="#31A8FF"
            fontSize="10.2"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
          >
            Ps
          </text>
        </svg>
      );

    case 'Adobe Premiere Pro':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4.5" fill="#00005B" stroke="#9999FF" strokeWidth="1.2" />
          <text
            x="12"
            y="15.5"
            textAnchor="middle"
            fill="#9999FF"
            fontSize="10.2"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
          >
            Pr
          </text>
        </svg>
      );

    case 'Canva':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#00C4CC" />
          <text
            x="12"
            y="15.7"
            textAnchor="middle"
            fill="#F4F3EF"
            fontSize="11.5"
            fontWeight="800"
            fontStyle="italic"
            fontFamily="Georgia, serif"
          >
            C
          </text>
        </svg>
      );

    case 'CapCut':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" fill="#0B1026" />
          <path
            d="M7 8.5L17 15.5M17 8.5L7 15.5"
            stroke="#F4F3EF"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <rect x="7" y="7" width="10" height="10" rx="1.5" stroke="#F4F3EF" strokeOpacity="0.35" strokeWidth="1" />
        </svg>
      );

    case 'Microsoft Office':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M5 17.5V6.5L14.5 3L19 4.6V19.4L14.5 21L5 17.5ZM14.5 17.6V6.4L8.5 8.5V15.5L14.5 17.6Z"
            fill="#D83B01"
          />
        </svg>
      );

    default:
      return null;
  }
}

export default function SkillIcon({ name, className = 'h-5 w-5 shrink-0' }) {
  const simple = SIMPLE_ICON_MAP[name];
  if (simple) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill={simple.color}
        className={`skill-chip-icon ${className}`}
        aria-hidden="true"
      >
        <path d={simple.icon.path} />
      </svg>
    );
  }

  return <CustomAppIcon name={name} className={`skill-chip-icon ${className}`} />;
}
