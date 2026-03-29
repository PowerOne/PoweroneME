/** Small line icons for AxiaWMS platform modules (24×24, brand stroke). */

type IconProps = { className?: string };

const s = "stroke-current stroke-[1.5] fill-none";

export function AxiaWmsModuleIcon({ moduleIndex, className }: IconProps & { moduleIndex: number }) {
  switch (moduleIndex) {
    case 0:
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <path className={s} d="M4 14h16v6H4z" strokeLinecap="round" strokeLinejoin="round" />
          <path className={s} d="M8 14V8h8v6" strokeLinecap="round" strokeLinejoin="round" />
          <path className={s} d="M4 8h16" strokeLinecap="round" />
        </svg>
      );
    case 1:
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <path className={s} d="M12 3v18M8 8l4-4 4 4" strokeLinecap="round" strokeLinejoin="round" />
          <path className={s} d="M6 21h12" strokeLinecap="round" />
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <path className={s} d="M9 5h11v14H9z" strokeLinecap="round" strokeLinejoin="round" />
          <path className={s} d="M5 9H3v10h6V9H7" strokeLinecap="round" strokeLinejoin="round" />
          <path className={s} d="M12 9v6M9 12h6" strokeLinecap="round" />
        </svg>
      );
    case 3:
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <path className={s} d="M4 7h16v10H4z" strokeLinecap="round" strokeLinejoin="round" />
          <path className={s} d="M8 11h8M8 14h5" strokeLinecap="round" />
        </svg>
      );
    case 4:
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <path className={s} d="M3 17h18v3H3z" strokeLinecap="round" strokeLinejoin="round" />
          <path className={s} d="M6 17V9l6-3 6 3v8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 5:
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <path className={s} d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4z" strokeLinecap="round" strokeLinejoin="round" />
          <path className={s} d="M13 13h7v7h-7z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 6:
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <path className={s} d="M12 3v6M8 21h8M8 11h8" strokeLinecap="round" />
          <path className={s} d="M8 11 12 7l4 4v10H8z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 7:
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <rect className={s} x="8" y="2" width="8" height="20" rx="2" strokeLinecap="round" />
          <path className={s} d="M11 18h2" strokeLinecap="round" />
        </svg>
      );
    case 8:
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <path className={s} d="M5 10h14v8H5z" strokeLinecap="round" strokeLinejoin="round" />
          <path className={s} d="M8 10V7h8v3M9 14h6" strokeLinecap="round" />
        </svg>
      );
    case 9:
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
