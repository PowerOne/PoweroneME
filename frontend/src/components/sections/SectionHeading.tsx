import { ReactNode } from "react";

type SectionHeadingProps = {
  children: ReactNode;
  className?: string;
  as?: "h2" | "h3";
};

export function SectionHeading({ children, className = "", as: Tag = "h2" }: SectionHeadingProps) {
  const base = Tag === "h2" ? "text-2xl font-semibold tracking-tight" : "text-xl font-semibold";
  return <Tag className={`${base} text-brand-900 ${className}`}>{children}</Tag>;
}
