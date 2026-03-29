import type { ReactNode } from "react";

type PageHeroProps = {
  title: string;
  /** Main hero paragraph; omit on pages that use only a supporting line (e.g. Solutions). */
  description?: string;
  /** Single supporting line under the title (or under description when both are set). */
  supportingLine?: string;
  actions?: ReactNode;
  overlayClassName?: string;
  /** Center headline, copy, and actions (e.g. home landing). */
  centered?: boolean;
};

export function PageHero({
  title,
  description,
  supportingLine,
  actions,
  overlayClassName,
  centered = false
}: PageHeroProps) {
  const overlay = overlayClassName ?? "absolute inset-0 bg-brand-900/60";

  const supportingMarginClass = description ? "mt-6" : "mt-4";

  const innerAlign = centered ? "flex flex-col items-center text-center" : "";
  const titleMax = centered ? "max-w-4xl" : "max-w-3xl";
  const bodyMax = centered ? "max-w-3xl mx-auto" : "max-w-2xl";
  const supportMax = centered ? "max-w-3xl mx-auto" : "max-w-3xl";
  const actionsRow = centered ? "mt-8 flex flex-wrap justify-center gap-4" : "mt-8 flex flex-wrap gap-4";

  return (
    <section className="relative overflow-hidden bg-cover bg-center bg-[url('/hero-banner.jpg')] py-24 text-white sm:py-28">
      <div className={overlay} aria-hidden />
      <div className={`relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${innerAlign}`}>
        <h1 className={`${titleMax} text-4xl font-semibold leading-tight sm:text-5xl ${centered ? "mx-auto" : ""}`}>
          {title}
        </h1>
        {description ? (
          <p className={`mt-4 text-lg text-white/90 ${bodyMax}`}>{description}</p>
        ) : null}
        {supportingLine ? (
          <p
            className={`${supportingMarginClass} text-base font-medium leading-relaxed text-white/90 sm:text-lg ${supportMax}`}
          >
            {supportingLine}
          </p>
        ) : null}
        {actions ? <div className={actionsRow}>{actions}</div> : null}
      </div>
    </section>
  );
}
