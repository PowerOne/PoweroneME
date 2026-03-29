/** Small line icons for AxiaB2B platform modules (24×24, brand stroke). */

type IconProps = { className?: string };

const s = "stroke-current stroke-[1.5] fill-none";

export function AxiaB2bModuleIcon({ moduleIndex, className }: IconProps & { moduleIndex: number }) {
  switch (moduleIndex) {
    case 0:
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <circle className={s} cx="9" cy="20" r="1.5" />
          <circle className={s} cx="17" cy="20" r="1.5" />
          <path className={s} d="M3 5h2l1.5 9h12l2-6H6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 1:
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <rect className={s} x="3" y="5" width="18" height="14" rx="2" strokeLinecap="round" />
          <path className={s} d="M7 9h10M7 13h6" strokeLinecap="round" />
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <path className={s} d="M3 18h18M5 18V9l4-3 4 3v9M13 18V6l4 3v9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 3:
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <rect className={s} x="8" y="2" width="8" height="20" rx="2" strokeLinecap="round" />
          <path className={s} d="M11 18h2" strokeLinecap="round" />
        </svg>
      );
    case 4:
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <path className={s} d="M4 19V5M4 19h16M8 15v-4M12 15V9M16 15v-2" strokeLinecap="round" />
        </svg>
      );
    case 5:
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <path className={s} d="M4 18c2-6 6-9 8-11s3-2 4-1" strokeLinecap="round" strokeLinejoin="round" />
          <path className={s} d="M12 3v4M12 17v4" strokeLinecap="round" />
        </svg>
      );
    case 6:
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <path className={s} d="M4 9h16v10H4z" strokeLinecap="round" strokeLinejoin="round" />
          <path className={s} d="M8 9V7a4 4 0 0 1 4-4v0a4 4 0 0 1 4 4v2" strokeLinecap="round" />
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
