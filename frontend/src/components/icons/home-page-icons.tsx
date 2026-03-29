import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { className?: string };

const stroke = "stroke-current stroke-[1.5] fill-none";

/** Home page — matches pitch-deck icon stroke weight */

export function IconHomeIntegration(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...props}>
      <circle className={stroke} cx="6" cy="6" r="2.5" strokeLinecap="round" />
      <circle className={stroke} cx="18" cy="6" r="2.5" strokeLinecap="round" />
      <circle className={stroke} cx="12" cy="18" r="2.5" strokeLinecap="round" />
      <path className={stroke} d="M8 7.5h8M12 8.5v7M8.5 17.5l3-2M15.5 17.5l-3-2" strokeLinecap="round" />
    </svg>
  );
}

export function IconHomeMobile(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...props}>
      <rect className={stroke} x="8" y="3" width="8" height="18" rx="2" strokeLinecap="round" />
      <path className={stroke} d="M11 18h2" strokeLinecap="round" />
    </svg>
  );
}

export function IconHomeAI(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...props}>
      <path
        className={stroke}
        d="M12 3v2M12 19v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M3 12h2M19 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
        strokeLinecap="round"
      />
      <circle className={stroke} cx="12" cy="12" r="4" strokeLinecap="round" />
    </svg>
  );
}

export function IconHomeExpertise(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...props}>
      <path className={stroke} d="M12 21a9 9 0 1 0-9-9" strokeLinecap="round" />
      <path className={stroke} d="M12 12a3 3 0 1 0-3-3" strokeLinecap="round" />
      <path className={stroke} d="M3 12h6M12 3v6" strokeLinecap="round" />
    </svg>
  );
}

export function IconHomeMobilitySolutions(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...props}>
      <path className={stroke} d="M8 21V10l8-4v15" strokeLinecap="round" strokeLinejoin="round" />
      <path className={stroke} d="M4 14h4M4 18h4" strokeLinecap="round" />
      <circle className={stroke} cx="17" cy="17" r="2" strokeLinecap="round" />
      <path className={stroke} d="M15 17h-2" strokeLinecap="round" />
    </svg>
  );
}

export function IconHomeFAR(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...props}>
      <path className={stroke} d="M7 3h7l5 5v13H7z" strokeLinecap="round" strokeLinejoin="round" />
      <path className={stroke} d="M14 3v5h5" strokeLinecap="round" strokeLinejoin="round" />
      <path className={stroke} d="M9 13h6M9 17h4" strokeLinecap="round" />
    </svg>
  );
}

export function IconHomeAudit(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...props}>
      <path className={stroke} d="M9 11l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
      <path className={stroke} d="M4 4h16v16H4z" strokeLinecap="round" strokeLinejoin="round" />
      <path className={stroke} d="M8 20V8h8" strokeLinecap="round" />
    </svg>
  );
}

export function IconHomeAssess(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...props}>
      <path className={stroke} d="M3 6h7v7H3zM14 6h7v4h-7zM14 14h7v4h-7zM3 15h7v3H3z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconHomeDesign(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...props}>
      <path className={stroke} d="M12 3l8 4v10l-8 4-8-4V7z" strokeLinecap="round" strokeLinejoin="round" />
      <path className={stroke} d="M12 12l8-4M12 12v10M12 12 4 8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconHomeDeploy(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...props}>
      <path className={stroke} d="M4 14l8 4 8-4" strokeLinecap="round" strokeLinejoin="round" />
      <path className={stroke} d="M4 10l8 4 8-4" strokeLinecap="round" strokeLinejoin="round" />
      <path className={stroke} d="M12 22V6" strokeLinecap="round" />
      <path className={stroke} d="M12 6L4 2v4l8 4 8-4V2z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
