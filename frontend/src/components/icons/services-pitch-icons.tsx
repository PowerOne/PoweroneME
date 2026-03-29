import type { ServicePitchIconName } from "@/lib/service-pitch-types";

const stroke = "stroke-current stroke-[1.5] fill-none";

export type { ServicePitchIconName };

export function ServicePitchIcon({
  name,
  className
}: {
  name: ServicePitchIconName;
  className?: string;
}) {
  const strokeCls = stroke;
  switch (name) {
    case "eam":
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <path
            className={strokeCls}
            d="M4 20V10l8-4 8 4v10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path className={strokeCls} d="M9 20v-6h6v6" strokeLinecap="round" strokeLinejoin="round" />
          <path className={strokeCls} d="M4 10h16" strokeLinecap="round" />
        </svg>
      );
    case "far":
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <path className={strokeCls} d="M4 7h6v10H4z" strokeLinecap="round" strokeLinejoin="round" />
          <path className={strokeCls} d="M7 7V5M7 17v2" strokeLinecap="round" />
          <path className={strokeCls} d="M14 8h6M14 12h6M14 16h4" strokeLinecap="round" />
        </svg>
      );
    case "warehouse":
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <path className={strokeCls} d="M4 7h16v10H4z" strokeLinecap="round" strokeLinejoin="round" />
          <path className={strokeCls} d="M8 11h4M8 14h8" strokeLinecap="round" />
          <path className={strokeCls} d="M4 7l2-3h12l2 3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "document":
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <path className={strokeCls} d="M7 3h7l5 5v13H7z" strokeLinecap="round" strokeLinejoin="round" />
          <path className={strokeCls} d="M14 3v5h5" strokeLinecap="round" strokeLinejoin="round" />
          <path className={strokeCls} d="M9 13h6M9 17h6" strokeLinecap="round" />
        </svg>
      );
    case "integration":
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <circle className={strokeCls} cx="6" cy="12" r="3" />
          <circle className={strokeCls} cx="18" cy="7" r="3" />
          <circle className={strokeCls} cx="18" cy="17" r="3" />
          <path className={strokeCls} d="M8.5 10.5 14 8M8.5 13.5 14 16" strokeLinecap="round" />
        </svg>
      );
    case "field":
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <path
            className={strokeCls}
            d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle className={strokeCls} cx="12" cy="10" r="2.5" />
        </svg>
      );
    case "grc":
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <path className={strokeCls} d="M12 3 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6l-8-3z" strokeLinecap="round" strokeLinejoin="round" />
          <path className={strokeCls} d="m9 12 2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "managed":
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <path className={strokeCls} d="M12 2v4M12 18v4" strokeLinecap="round" />
          <path className={strokeCls} d="M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83" strokeLinecap="round" />
          <path className={strokeCls} d="M2 12h4M18 12h4" strokeLinecap="round" />
          <circle className={strokeCls} cx="12" cy="12" r="4" />
        </svg>
      );
    default:
      return null;
  }
}
