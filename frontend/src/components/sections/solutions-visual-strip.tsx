"use client";

import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from "react";
import { Container } from "@/components/layout/Container";

/** Local assets under `public/images/solutions/strip`. */
const STRIP_IMAGES = [
  {
    src: "/images/solutions/strip/strip-1.jpg",
    alt: "Mobile-first enterprise workflow on a handheld device"
  },
  {
    src: "/images/solutions/strip/strip-2.jpg",
    alt: "Warehouse scanning and automation operations"
  },
  {
    src: "/images/solutions/strip/strip-3.jpg",
    alt: "Asset management dashboards and operational visibility"
  },
  {
    src: "/images/solutions/strip/strip-4.jpg",
    alt: "Document workflow and digital process screens"
  },
  {
    src: "/images/solutions/strip/strip-5.jpg",
    alt: "Field operations with rugged mobile devices"
  }
] as const;

function FadeInItem({
  children,
  delayMs = 0
}: {
  children: ReactNode;
  delayMs?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const motionStyle: CSSProperties = {
    transitionDelay: visible ? `${delayMs}ms` : "0ms"
  };

  return (
    <div
      ref={ref}
      style={motionStyle}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:delay-0 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
      }`}
    >
      {children}
    </div>
  );
}

export function SolutionsVisualStrip() {
  return (
    <div className="w-full border-t border-slate-200/80 bg-slate-50 py-12 sm:py-14">
      <Container>
        <div className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {STRIP_IMAGES.map((img, i) => (
            <FadeInItem key={img.src} delayMs={i * 80}>
              <div className="relative aspect-video overflow-hidden rounded-xl border border-slate-200/90 bg-slate-200 shadow-md ring-1 ring-black/5">
                {/* eslint-disable-next-line @next/next/no-img-element -- static files in /public */}
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            </FadeInItem>
          ))}
        </div>
      </Container>
    </div>
  );
}
