/** Small line icons for AxiaSchool platform modules (24×24, brand stroke). */

type IconProps = { className?: string };

const s = "stroke-current stroke-[1.5] fill-none";

export function AxiaSchoolModuleIcon({ moduleIndex, className }: IconProps & { moduleIndex: number }) {
  switch (moduleIndex) {
    case 0:
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <path className={s} d="M4 19.5 12 15l8 4.5" strokeLinecap="round" strokeLinejoin="round" />
          <path className={s} d="M12 15V4.5" strokeLinecap="round" />
          <path className={s} d="M20 6 12 2 4 6l8 4 8-4z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 1:
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <path className={s} d="M8 7h8v10H8z" strokeLinecap="round" strokeLinejoin="round" />
          <path className={s} d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" strokeLinecap="round" />
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <path className={s} d="M4 19V5M4 19h16M8 15v-4M12 15V9M16 15v-2" strokeLinecap="round" />
        </svg>
      );
    case 3:
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <rect className={s} x="3" y="4" width="18" height="18" rx="2" strokeLinecap="round" />
          <path className={s} d="M3 10h18M8 4v18" strokeLinecap="round" />
        </svg>
      );
    case 4:
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <path className={s} d="M21 15a4 4 0 0 1-4 4H7l-4 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 5:
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <path className={s} d="M7 3h7l5 5v13H7z" strokeLinecap="round" strokeLinejoin="round" />
          <path className={s} d="M14 3v5h5" strokeLinecap="round" strokeLinejoin="round" />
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
          <circle className={s} cx="12" cy="12" r="3" strokeLinecap="round" />
          <path className={s} d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41" strokeLinecap="round" />
        </svg>
      );
  }
}
