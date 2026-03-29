/** Small line icons for AxiaCarbonIQ platform modules (24×24, brand stroke). */

type IconProps = { className?: string };

const s = "stroke-current stroke-[1.5] fill-none";

export function AxiaCarbonIQModuleIcon({ moduleIndex, className }: IconProps & { moduleIndex: number }) {
  switch (moduleIndex) {
    case 0:
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <ellipse className={s} cx="12" cy="12" rx="8" ry="4" strokeLinecap="round" />
          <path className={s} d="M4 12h16M12 4v16" strokeLinecap="round" />
        </svg>
      );
    case 1:
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <path className={s} d="M4 19V5M4 19h16" strokeLinecap="round" />
          <path className={s} d="M8 15v-3M12 15V8M16 15v-5" strokeLinecap="round" />
          <circle className={s} cx="18" cy="6" r="2" strokeLinecap="round" />
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <path className={s} d="M12 3v4M12 17v4M5 8l3 2M16 14l3 2" strokeLinecap="round" />
          <circle className={s} cx="12" cy="12" r="5" strokeLinecap="round" />
          <path className={s} d="M12 9v6l4 2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 3:
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <path className={s} d="M7 3h7l5 5v13H7z" strokeLinecap="round" strokeLinejoin="round" />
          <path className={s} d="M14 3v5h5" strokeLinecap="round" strokeLinejoin="round" />
          <path className={s} d="M9 15h6M9 11h4" strokeLinecap="round" />
        </svg>
      );
    case 4:
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <path className={s} d="M4 19V5M4 19h16" strokeLinecap="round" />
          <path className={s} d="M8 15l3-4 3 2 4-5" strokeLinecap="round" strokeLinejoin="round" />
          <circle className={s} cx="18" cy="7" r="1.5" strokeLinecap="round" />
        </svg>
      );
    case 5:
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <circle className={s} cx="12" cy="12" r="3" strokeLinecap="round" />
          <path className={s} d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41" strokeLinecap="round" />
          <path className={s} d="M2 12h2M20 12h2" strokeLinecap="round" />
        </svg>
      );
    case 6:
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <path className={s} d="M4 19V5M4 19h16" strokeLinecap="round" />
          <path className={s} d="M8 15v-4M12 15V9M16 15v-6" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <rect className={s} x="4" y="4" width="7" height="7" rx="1" strokeLinecap="round" />
          <rect className={s} x="13" y="4" width="7" height="7" rx="1" strokeLinecap="round" />
          <rect className={s} x="4" y="13" width="7" height="7" rx="1" strokeLinecap="round" />
          <path className={s} d="M13 13h7v7h-7z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}
