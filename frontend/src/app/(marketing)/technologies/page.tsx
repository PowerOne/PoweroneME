import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { makeMetadata } from "@/lib/metadata";
import { routes } from "@/lib/routes";

const pageTitle = "Technologies That Power Modern Enterprise Operations";
const pageDescription =
  "PowerOneME delivers a unified technology foundation that connects field teams, warehouses, and enterprise systems. Our solutions combine mobility, automation, and AI to help organizations operate with greater accuracy, speed, and intelligence.";

export const metadata = makeMetadata(pageTitle, pageDescription, "/technologies", "/og/technologies-og.jpg");

const coreCapabilities = [
  {
    title: "Barcode Scanning",
    body: "Fast, reliable data capture for field inspections, warehouse operations, and asset tracking."
  },
  {
    title: "RFID Tracking",
    body: "Real-time visibility of assets, inventory, and movement across distributed environments."
  },
  {
    title: "BLE / Bluetooth Automation",
    body: "Proximity-based triggers, hands-free workflows, and smart alerts that streamline operations."
  },
  {
    title: "Rugged Mobility & Industrial Devices",
    body: "Enterprise-grade handhelds, tablets, and wearables designed for harsh field and warehouse conditions."
  },
  {
    title: "AI-Driven Automation & Analytics",
    body: "Predictive insights, anomaly detection, and automated decision support for smarter operations."
  }
] as const;

const enterpriseIntegration = [
  {
    title: "Real-Time System Synchronization",
    body: "Seamless data flow between ERP, EAM, WMS, and backend systems."
  },
  {
    title: "Unified Field–Warehouse–Enterprise Connectivity",
    body: "Consistent workflows and shared data across all operational layers."
  },
  {
    title: "Flexible Deployment Models",
    body: "Cloud, hybrid, or on-premise options based on organizational and compliance requirements."
  },
  {
    title: "Interoperability with Leading Platforms",
    body: "Compatibility with major enterprise ecosystems, device manufacturers, and mobility platforms."
  }
] as const;

const axiaEcosystemIntro =
  "A modular suite of enterprise applications built on a unified architecture, designed to scale with your business.";

const axiaEcosystemItems = [
  "AxiaEAM – Enterprise Fixed Asset Management",
  "AxiaDoc – AI-Powered Document Management",
  "AxiaWMS – Warehouse Mobility & Inventory Management",
  "AxiaB2B – B2B Ordering & Delivery Management",
  "AxiaSchool – AI-Enabled School Management Platform",
  "AxiaCarbonIQ – Sustainability & Emissions Intelligence"
] as const;

const closingIntro =
  "PowerOneME helps organizations modernize workflows, improve visibility, and accelerate decision-making through mobility, automation, and AI.";

export default function TechnologiesPage() {
  return (
    <>
      <PageHero title={pageTitle} description={pageDescription} />
      <section className="py-16">
        <Container>
          <div className="mt-0 space-y-12">
            <div>
              <SectionHeading className="mb-6">Core Technology Capabilities</SectionHeading>
              <div className="space-y-8">
                {coreCapabilities.map((item) => (
                  <div key={item.title}>
                    <SectionHeading as="h3" className="mb-2">
                      {item.title}
                    </SectionHeading>
                    <p className="max-w-3xl text-slate-700 leading-relaxed">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <SectionHeading className="mb-6">Enterprise Integration Capabilities</SectionHeading>
              <div className="space-y-8">
                {enterpriseIntegration.map((item) => (
                  <div key={item.title}>
                    <SectionHeading as="h3" className="mb-2">
                      {item.title}
                    </SectionHeading>
                    <p className="max-w-3xl text-slate-700 leading-relaxed">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <SectionHeading className="mb-4">Axia Software Ecosystem</SectionHeading>
              <p className="max-w-3xl text-lg text-slate-700 leading-relaxed">{axiaEcosystemIntro}</p>
              <ul className="mt-6 max-w-3xl space-y-2 text-slate-700">
                {axiaEcosystemItems.map((line) => (
                  <li key={line} className="flex gap-2">
                    <span className="text-brand-600" aria-hidden>
                      ·
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <SectionHeading className="mb-4">Transform Your Operations with Modern Enterprise Technologies</SectionHeading>
              <p className="max-w-3xl text-slate-700 leading-relaxed">{closingIntro}</p>
              <Link
                href={routes.contact}
                className="mt-8 inline-flex items-center justify-center rounded-lg bg-brand-900 px-8 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-brand-700"
              >
                Speak to an Expert
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
