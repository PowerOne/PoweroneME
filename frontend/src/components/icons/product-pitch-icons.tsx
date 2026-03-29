import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { className?: string };

const stroke = "stroke-current stroke-[1.5] fill-none";

/** Consistent 24×24 pitch-deck iconography (outline, rounded caps) */
export function IconAxiaEAM(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...props}>
      <path className={stroke} d="M4 20V10l8-4 8 4v10" strokeLinecap="round" strokeLinejoin="round" />
      <path className={stroke} d="M9 20v-6h6v6" strokeLinecap="round" strokeLinejoin="round" />
      <path className={stroke} d="M4 10h16" strokeLinecap="round" />
    </svg>
  );
}

export function IconAxiaWMS(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...props}>
      <path className={stroke} d="M4 7h16v10H4z" strokeLinecap="round" strokeLinejoin="round" />
      <path className={stroke} d="M8 11h4M8 14h8" strokeLinecap="round" />
      <path className={stroke} d="M4 7l2-3h12l2 3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconAxiaDoc(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...props}>
      <path className={stroke} d="M7 3h7l5 5v13H7z" strokeLinecap="round" strokeLinejoin="round" />
      <path className={stroke} d="M14 3v5h5" strokeLinecap="round" strokeLinejoin="round" />
      <path className={stroke} d="M9 13h6M9 17h6" strokeLinecap="round" />
    </svg>
  );
}

export function IconAxiaB2B(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...props}>
      <circle className={stroke} cx="9" cy="20" r="1.5" />
      <circle className={stroke} cx="17" cy="20" r="1.5" />
      <path className={stroke} d="M3 5h2l1.5 9h12l2-6H6" strokeLinecap="round" strokeLinejoin="round" />
      <path className={stroke} d="M16 8V5a2 2 0 0 0-2-2h-2" strokeLinecap="round" />
    </svg>
  );
}

export function IconAxiaSchool(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...props}>
      <path className={stroke} d="M4 10 12 6l8 4-8 4-8-4z" strokeLinecap="round" strokeLinejoin="round" />
      <path className={stroke} d="M6 12v5l6 3 6-3v-5" strokeLinecap="round" strokeLinejoin="round" />
      <path className={stroke} d="M12 22v-8" strokeLinecap="round" />
    </svg>
  );
}

export function IconAxiaCarbonIQ(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...props}>
      <circle className={stroke} cx="12" cy="12" r="9" strokeLinecap="round" />
      <path
        className={stroke}
        d="M12 3v4M12 17v4M3 12h4M17 12h4"
        strokeLinecap="round"
      />
      <path
        className={stroke}
        d="M7 16c1.5-3 3.5-5 5-7s2.5-2.5 4-2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export type ProductPitchIconName = "eam" | "wms" | "doc" | "b2b" | "school" | "carbon";

export function ProductPitchIcon({ name, className }: { name: ProductPitchIconName; className?: string }) {
  switch (name) {
    case "eam":
      return <IconAxiaEAM className={className} />;
    case "wms":
      return <IconAxiaWMS className={className} />;
    case "doc":
      return <IconAxiaDoc className={className} />;
    case "b2b":
      return <IconAxiaB2B className={className} />;
    case "school":
      return <IconAxiaSchool className={className} />;
    case "carbon":
      return <IconAxiaCarbonIQ className={className} />;
    default:
      return null;
  }
}

export type IndustryPitchIconName =
  | "government"
  | "logistics"
  | "manufacturing"
  | "retail"
  | "education"
  | "corporate";

export function IndustryPitchIcon({
  name,
  className
}: {
  name: IndustryPitchIconName;
  className?: string;
}) {
  const strokeCls = "stroke-current stroke-[1.5] fill-none";
  switch (name) {
    case "government":
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <path
            className={strokeCls}
            d="M6 21V9l6-4 6 4v12M9 21v-6h6v6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "logistics":
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <path
            className={strokeCls}
            d="M14 18V6H4v12h2M14 18h6l2-4v-4h-5M14 18h-4M6 18H4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle className={strokeCls} cx="8" cy="18" r="2" />
          <circle className={strokeCls} cx="18" cy="18" r="2" />
        </svg>
      );
    case "manufacturing":
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <circle className={strokeCls} cx="12" cy="12" r="3" />
          <path className={strokeCls} d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" strokeLinecap="round" />
        </svg>
      );
    case "retail":
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <path className={strokeCls} d="M4 10h16v10H4z" strokeLinecap="round" strokeLinejoin="round" />
          <path className={strokeCls} d="M8 14h8M8 17h5" strokeLinecap="round" />
          <path className={strokeCls} d="M6 10V7a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3" strokeLinecap="round" />
        </svg>
      );
    case "education":
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <path className={strokeCls} d="M4 19.5 12 15l8 4.5" strokeLinecap="round" strokeLinejoin="round" />
          <path className={strokeCls} d="M12 15V4.5" strokeLinecap="round" />
          <path className={strokeCls} d="M20 6 12 2 4 6l8 4 8-4z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "corporate":
      return (
        <svg viewBox="0 0 24 24" aria-hidden className={className}>
          <path className={strokeCls} d="M4 21V8l4-2v15M10 21V5l4-2v18M16 21V10l4-2v13" strokeLinecap="round" strokeLinejoin="round" />
          <path className={strokeCls} d="M3 21h18" strokeLinecap="round" />
        </svg>
      );
    default:
      return null;
  }
}
