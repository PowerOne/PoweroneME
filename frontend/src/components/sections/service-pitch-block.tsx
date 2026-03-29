import { ServicePitchIcon } from "@/components/icons/services-pitch-icons";
import type { ServicePitchIconName } from "@/lib/service-pitch-types";

export type ServicePitchBlockProps = {
  title: string;
  description: string;
  capabilities: readonly string[];
  icon: ServicePitchIconName;
};

export function ServicePitchBlock({ title, description, capabilities, icon }: ServicePitchBlockProps) {
  return (
    <article className="flex h-full flex-col rounded-lg border border-slate-200/90 bg-white p-6 shadow-md ring-1 ring-black/[0.04] transition-all duration-200 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lg">
      <div
        className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-brand-100 bg-gradient-to-br from-brand-50 to-brand-100/80 text-brand-600 shadow-sm"
        aria-hidden
      >
        <ServicePitchIcon name={icon} className="h-12 w-12" />
      </div>
      <h2 className="mt-6 text-lg font-semibold text-brand-900">{title}</h2>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{description}</p>
      <div className="mt-6 border-t border-slate-100 pt-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Capabilities</p>
        <ul className="mt-3 space-y-2.5 text-sm leading-snug text-slate-700">
          {capabilities.map((line) => (
            <li key={line} className="flex gap-2">
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand-500" aria-hidden />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
