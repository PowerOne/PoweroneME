import Link from "next/link";
import {
  ProductPitchIcon,
  type ProductPitchIconName
} from "@/components/icons/product-pitch-icons";

export type ProductPitchCardProps = {
  name: string;
  usp: string;
  highlights: readonly string[];
  href: string;
  icon: ProductPitchIconName;
};

export function ProductPitchCard({ name, usp, highlights, href, icon }: ProductPitchCardProps) {
  return (
    <article className="flex h-full flex-col rounded-lg border border-brand-200 bg-white p-6 shadow-md transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
      <div
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600"
        aria-hidden
      >
        <ProductPitchIcon name={icon} className="h-6 w-6" />
      </div>
      <h2 className="mt-5 text-lg font-semibold text-brand-900">{name}</h2>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{usp}</p>
      <ul className="mt-5 space-y-2 border-t border-slate-100 pt-5 text-sm text-slate-700">
        {highlights.map((line) => (
          <li key={line} className="flex gap-2">
            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand-500" aria-hidden />
            <span>{line}</span>
          </li>
        ))}
      </ul>
      <Link
        href={href}
        className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-brand-600 transition hover:text-brand-700"
      >
        Learn More
        <span aria-hidden>→</span>
      </Link>
    </article>
  );
}
