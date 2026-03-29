/** Small line icons for AxiaEAM platform modules (24×24, brand stroke). */

type IconProps = { className?: string };

const s = "stroke-current stroke-[1.5] fill-none";

export function AxiaEamModuleIcon({ moduleIndex, className }: IconProps & { moduleIndex: number }) {
  switch (moduleIndex) {
    case 0:
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <path className={s} d="M4 20V10l8-4 8 4v10" strokeLinecap="round" strokeLinejoin="round" />
          <path className={s} d="M9 20v-6h6v6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 1:
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <path className={s} d="M9 11H5v9h14v-9h-4" strokeLinecap="round" strokeLinejoin="round" />
          <path className={s} d="M9 11V7h6v4" strokeLinecap="round" strokeLinejoin="round" />
          <path className={s} d="M12 7V3" strokeLinecap="round" />
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <rect className={s} x="3" y="4" width="18" height="18" rx="2" strokeLinecap="round" />
          <path className={s} d="M3 10h18M8 4v6M16 4v6" strokeLinecap="round" />
        </svg>
      );
    case 3:
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <rect className={s} x="7" y="2" width="10" height="20" rx="2" strokeLinecap="round" />
          <path className={s} d="M11 18h2" strokeLinecap="round" />
        </svg>
      );
    case 4:
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <path className={s} d="M4 7h6v10H4zM14 7h6v6h-6z" strokeLinecap="round" strokeLinejoin="round" />
          <path className={s} d="M7 7V5M17 7V5" strokeLinecap="round" />
          <path className={s} d="M10 12h4" strokeLinecap="round" />
        </svg>
      );
    case 5:
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <path className={s} d="M9 11l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
          <rect className={s} x="4" y="4" width="16" height="16" rx="2" strokeLinecap="round" />
        </svg>
      );
    case 6:
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <path className={s} d="M4 19V5M4 19h16M8 15v-4M12 15V9M16 15v-6" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <circle className={s} cx="12" cy="12" r="3" strokeLinecap="round" />
          <path className={s} d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41" strokeLinecap="round" />
        </svg>
      );
  }
}
