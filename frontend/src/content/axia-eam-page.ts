/**
 * AxiaEAM product page copy (dedicated product landing; not generic template).
 */

export const axiaEamHero = {
  name: "AxiaEAM",
  tagline: "Enterprise Asset Management for Modern Operations",
  subtext:
    "Mobile-first and RFID-ready, AxiaEAM integrates with your ERP and operational systems. It unifies asset lifecycle, maintenance, audits, and reconciliation in one governed platform.",
  primaryCta: { label: "Request an AxiaEAM Demo", href: "/contact" },
  secondaryCta: { label: "Download Product Sheet", href: "/documents/axiaeam-product-sheet.pdf" }
} as const;

export const axiaEamStripImages = [
  { src: "/images/axiaeam/strip/strip-1.jpg", alt: "Mobile asset scanning in the field" },
  { src: "/images/axiaeam/strip/strip-2.jpg", alt: "RFID-enabled asset identification workflows" },
  { src: "/images/axiaeam/strip/strip-3.jpg", alt: "Asset lifecycle dashboards and KPI visibility" },
  { src: "/images/axiaeam/strip/strip-4.jpg", alt: "Digital work order and maintenance screens" },
  { src: "/images/axiaeam/strip/strip-5.jpg", alt: "Audit and asset reconciliation views" }
] as const;

export const axiaEamCapabilities = [
  {
    iconSrc: "/images/axiaeam/icons/capability-asset-lifecycle.svg",
    title: "Asset Lifecycle Management",
    description:
      "Plan, track, and retire assets with consistent data from acquisition through disposal. Align finance, operations, and maintenance on a single register."
  },
  {
    iconSrc: "/images/axiaeam/icons/capability-maintenance.svg",
    title: "Preventive & Predictive Maintenance",
    description:
      "Schedule preventive work, capture condition data, and support reliability programs with workflows tied directly to the asset record."
  },
  {
    iconSrc: "/images/axiaeam/icons/capability-mobile-work-orders.svg",
    title: "Mobile Work Orders",
    description:
      "Dispatch, execute, and close work orders on rugged devices—online or offline—with full traceability back to the asset and location."
  },
  {
    iconSrc: "/images/axiaeam/icons/capability-rfid.svg",
    title: "RFID/Barcode Asset Tracking",
    description:
      "Identify assets at speed with barcode, QR, and RFID. Reduce manual entry, improve cycle counts, and strengthen physical-to-system alignment."
  },
  {
    iconSrc: "/images/axiaeam/icons/capability-audits.svg",
    title: "Asset Audits & Reconciliation",
    description:
      "Run structured physical audits, capture exceptions, and drive reconciliation workflows that keep the register audit-ready."
  },
  {
    iconSrc: "/images/axiaeam/icons/capability-integration.svg",
    title: "ERP/EAM/WMS Integration",
    description:
      "Exchange master data, transactions, and status with ERP, EAM, and WMS through APIs and integration patterns your enterprise already trusts."
  }
] as const;

export const axiaEamModules = [
  {
    title: "Asset Register",
    description: "Authoritative asset master with classifications, locations, and financial attributes."
  },
  {
    title: "Work Orders",
    description: "Create, assign, and complete maintenance and service work with mobile execution."
  },
  {
    title: "Maintenance Scheduling",
    description: "Calendar and meter-based plans with compliance visibility for critical assets."
  },
  {
    title: "Mobile App",
    description: "Purpose-built field experience for scanning, work execution, and offline resilience."
  },
  {
    title: "RFID/Barcode Engine",
    description: "Device integration and decode services for high-throughput identification."
  },
  {
    title: "Audit & Verification",
    description: "Campaign-based physical verification with exception handling and sign-off."
  },
  {
    title: "Reporting & Dashboards",
    description: "Operational and executive views for asset health, backlog, and compliance."
  },
  {
    title: "Integration Layer",
    description: "Connectors, APIs, and message flows to ERP, EAM, and adjacent systems."
  }
] as const;

export const axiaEamArchitecture = {
  diagramSrc: "/images/axiaeam/architecture/architecture.svg",
  diagramAlt:
    "AxiaEAM architecture: mobile app layer, API and sync, core modules including asset register and work orders, ERP EAM WMS finance integration, and reporting dashboards",
  subheading:
    "A modular, mobile-first architecture built for accuracy, integration, and operational control.",
  body: "AxiaEAM uses a modular, mobile-first architecture that connects field execution with enterprise systems in real time. Mobile apps capture asset data using barcode and RFID technologies, while the API and synchronization layer ensures validated, secure data flow into the core platform modules. The asset register, work orders, maintenance scheduling, and audit engine operate on a unified data model, enabling accurate lifecycle tracking and reconciliation. AxiaEAM integrates with ERP, EAM, and financial systems to maintain a single source of truth, while dashboards and reporting provide real-time visibility and audit-ready compliance.",
  highlights: [
    {
      iconSrc: "/images/axiaeam/icons/arch-highlight-mobile-execution.svg",
      title: "Mobile Execution",
      description: "Scan-driven workflows for tagging, audits, work orders, and maintenance."
    },
    {
      iconSrc: "/images/axiaeam/icons/arch-highlight-unified-register.svg",
      title: "Unified Asset Register",
      description: "A governed, enterprise-grade asset repository with lifecycle tracking."
    },
    {
      iconSrc: "/images/axiaeam/icons/arch-highlight-enterprise-integration.svg",
      title: "Enterprise Integration",
      description: "Bi-directional integration with ERP, EAM, WMS, and finance systems."
    }
  ] as const
} as const;

export type AxiaEamPitchIndustryIcon =
  | "manufacturing"
  | "logistics"
  | "government"
  | "education"
  | "corporate";

export type AxiaEamIndustryItem =
  | { label: string; kind: "pitch"; icon: AxiaEamPitchIndustryIcon }
  | { label: string; kind: "img"; iconSrc: string; iconAlt: string };

export const axiaEamIndustries: readonly AxiaEamIndustryItem[] = [
  { label: "Manufacturing", kind: "pitch", icon: "manufacturing" },
  { label: "Logistics & Supply Chain", kind: "pitch", icon: "logistics" },
  { label: "Government", kind: "pitch", icon: "government" },
  {
    label: "Healthcare",
    kind: "img",
    iconSrc: "/images/axiaeam/icons/industry-healthcare.svg",
    iconAlt: "Healthcare facilities managing clinical and facility assets"
  },
  {
    label: "Hospitality",
    kind: "img",
    iconSrc: "/images/axiaeam/icons/industry-hospitality.svg",
    iconAlt: "Hospitality estates with distributed equipment and FF&E"
  },
  { label: "Education", kind: "pitch", icon: "education" },
  { label: "Corporate Enterprises", kind: "pitch", icon: "corporate" }
];

export const axiaEamOutcomes = [
  {
    metric: "30–60% faster audits",
    text: "Structured mobile campaigns and RFID-assisted counts shorten wall-to-wall and sample-based audit cycles."
  },
  {
    metric: "99% asset register accuracy",
    text: "Continuous verification and integration reduce drift between the physical estate and financial records."
  },
  {
    metric: "Reduced ghost assets",
    text: "Stronger tagging, location discipline, and reconciliation close gaps that drive write-offs and compliance risk."
  },
  {
    metric: "Lower maintenance downtime",
    text: "Work orders tied to asset condition and history help teams prioritize and complete work with less idle time."
  },
  {
    metric: "Improved compliance & traceability",
    text: "Immutable activity, approvals, and evidence support internal control and external assurance requirements."
  },
  {
    metric: "Faster reconciliation cycles",
    text: "Exception workflows and ERP-aligned postings accelerate period-end and project close processes."
  }
] as const;

export const axiaEamFooterCta = {
  headline: "See AxiaEAM in Action",
  subtext: "Explore how AxiaEAM can modernize your asset operations.",
  primary: { label: "Request an AxiaEAM Demo", href: "/contact" },
  secondary: { label: "Contact Our Team", href: "/contact" }
} as const;
