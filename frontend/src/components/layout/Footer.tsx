import { siteConfig } from "@/content/site";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-10 text-sm text-slate-600 sm:px-6 lg:px-8">
        <Image
          src="/logo.png"
          alt={`${siteConfig.name} logo`}
          width={180}
          height={44}
          className="h-10 w-auto"
        />
        <p className="mt-3 font-medium text-slate-800">{siteConfig.name}</p>
        <p className="mt-2">{siteConfig.description}</p>
        <p className="mt-4">
          {siteConfig.contact.location} | {siteConfig.contact.email} | {siteConfig.contact.phone}
        </p>
      </div>
    </footer>
  );
}
