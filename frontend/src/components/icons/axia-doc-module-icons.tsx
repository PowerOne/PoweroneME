/** Small line icons for AxiaDoc platform modules (24×24, brand stroke). */

type IconProps = { className?: string };

const s = "stroke-current stroke-[1.5] fill-none";

export function AxiaDocModuleIcon({ moduleIndex, className }: IconProps & { moduleIndex: number }) {
  switch (moduleIndex) {
    case 0:
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <path className={s} d="M7 3h7l5 5v13H7z" strokeLinecap="round" strokeLinejoin="round" />
          <path className={s} d="M14 3v5h5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 1:
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <path className={s} d="M12 3v4M12 17v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83" strokeLinecap="round" />
          <circle className={s} cx="12" cy="12" r="4" strokeLinecap="round" />
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <rect className={s} x="4" y="4" width="16" height="16" rx="2" strokeLinecap="round" />
          <path className={s} d="M8 9h8M8 12h6M8 15h8" strokeLinecap="round" />
        </svg>
      );
    case 3:
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <circle className={s} cx="6" cy="8" r="2" />
          <circle className={s} cx="18" cy="8" r="2" />
          <path className={s} d="M6 10v6l6 3 6-3v-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 4:
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <path className={s} d="M9 11l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
          <rect className={s} x="4" y="4" width="16" height="16" rx="2" strokeLinecap="round" />
        </svg>
      );
    case 5:
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <path className={s} d="M12 2v20M8 6h11M8 12h8M8 18h11" strokeLinecap="round" />
        </svg>
      );
    case 6:
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <circle className={s} cx="11" cy="11" r="7" strokeLinecap="round" />
          <path className={s} d="M21 21l-4-4" strokeLinecap="round" />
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
