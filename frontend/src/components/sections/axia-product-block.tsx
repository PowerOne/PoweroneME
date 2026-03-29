import Link from "next/link";
import type { AxiaProduct } from "@/content/products";
import { routes } from "@/lib/routes";

type AxiaProductBlockProps = {
  product: AxiaProduct;
  /** When true, hides the top title block (use when the page hero already introduces the product). */
  omitHeader?: boolean;
};

export function AxiaProductBlock({ product, omitHeader = false }: AxiaProductBlockProps) {
  const ctaClass =
    "inline-flex items-center justify-center rounded-lg border border-brand-600 bg-brand-600 px-4 py-2.5 text-sm font-medium text-white shadow-md transition hover:bg-brand-700";
  const ctaSecondaryClass =
    "inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-brand-900 shadow-sm transition hover:border-brand-600 hover:text-brand-600";

  return (
    <article
      id={product.id}
      className="scroll-mt-24 rounded-lg border border-slate-200 bg-white p-8 shadow-md"
    >
      {omitHeader ? null : (
        <header className="border-b border-slate-100 pb-6">
          <p className="text-sm font-medium text-brand-600">{product.name}</p>
          <h2 className="mt-1 text-2xl font-semibold text-brand-900">{product.subtitle}</h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-700">
            {product.valueProposition}
          </p>
        </header>
      )}

      <div className={`grid gap-10 lg:grid-cols-2 ${omitHeader ? "" : "mt-8"}`}>
        <div>
          <h3 className="text-lg font-semibold text-brand-900">Key features</h3>
          <ul className="mt-4 space-y-2 text-slate-700">
            {product.keyFeatures.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="text-brand-600" aria-hidden>
                  ·
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-brand-900">Modules / functional areas</h3>
          <ul className="mt-4 space-y-2 text-slate-700">
            {product.modules.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="text-brand-600" aria-hidden>
                  ·
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-brand-900">Benefits</h3>
          <ul className="mt-4 space-y-2 text-slate-700">
            {product.benefits.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="text-brand-600" aria-hidden>
                  ·
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-brand-900">Integrations</h3>
          <ul className="mt-4 space-y-2 text-slate-700">
            {product.integrations.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="text-brand-600" aria-hidden>
                  ·
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-10">
        <h3 className="text-lg font-semibold text-brand-900">Pain points solved</h3>
        <ul className="mt-4 space-y-2 text-slate-700">
          {product.painPoints.map((item) => (
            <li key={item} className="flex gap-2">
              <span className="text-brand-600" aria-hidden>
                ·
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-10 flex flex-wrap gap-3 border-t border-slate-100 pt-8">
        {product.ctas.map((label) => (
          <Link
            key={label}
            href={routes.contact}
            className={label === "Request Demo" ? ctaClass : ctaSecondaryClass}
          >
            {label}
          </Link>
        ))}
      </div>
      <p className="mt-3 text-xs text-slate-500">
        Use the contact form to request a demo, a brochure, or a conversation with our specialists.
      </p>
    </article>
  );
}
