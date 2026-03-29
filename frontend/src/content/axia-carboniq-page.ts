/**
 * AxiaCarbonIQ product page copy (dedicated product landing).
 */

export const axiaCarbonIQHero = {
  name: "AxiaCarbonIQ",
  tagline: "Real-Time Carbon Intelligence for Sustainable Operations",
  subtext:
    "AxiaCarbonIQ is a sustainability and emissions-tracking platform that delivers real-time carbon insights, automated data capture, compliance reporting, and AI-driven reduction strategies.",
  primaryCta: { label: "Request an AxiaCarbonIQ Demo", href: "/contact" },
  secondaryCta: { label: "Download Product Sheet", href: "/documents/axiacarboniq-product-sheet.pdf" }
} as const;

export const axiaCarbonIQStripImages = [
  { src: "/images/axiacarboniq/strip/strip-1.jpg", alt: "Emissions dashboards with live KPIs and trend views" },
  { src: "/images/axiacarboniq/strip/strip-2.jpg", alt: "Carbon footprint analytics across sites and business units" },
  { src: "/images/axiacarboniq/strip/strip-3.jpg", alt: "Scope 1, 2, and 3 tracking and allocation screens" },
  { src: "/images/axiacarboniq/strip/strip-4.jpg", alt: "AI-driven reduction strategy recommendations" },
  { src: "/images/axiacarboniq/strip/strip-5.jpg", alt: "ESG and compliance reporting workflows" }
] as const;

export const axiaCarbonIQCapabilities = [
  {
    iconSrc: "/images/axiacarboniq/icons/capability-scopes.svg",
    title: "Scope 1, 2 & 3 Emissions Tracking",
    description:
      "Model direct, indirect, and value-chain emissions with methodology-aware calculations. Allocate activity data to the right scopes and entities for board-ready transparency."
  },
  {
    iconSrc: "/images/axiacarboniq/icons/capability-data-capture.svg",
    title: "Automated Data Capture & Integration",
    description:
      "Ingest meters, ERP journals, IoT streams, and spreadsheets on a schedule you control. Reduce manual reconciliation with validation rules and lineage you can defend in audits."
  },
  {
    iconSrc: "/images/axiacarboniq/icons/capability-dashboards.svg",
    title: "Real-Time Carbon Dashboards",
    description:
      "Give sustainability, operations, and finance teams a shared view of intensity, hotspots, and progress to targets. Drill from portfolio to asset without exporting to shadow tools."
  },
  {
    iconSrc: "/images/axiacarboniq/icons/capability-ai-reduction.svg",
    title: "AI-Driven Reduction Strategies",
    description:
      "Surface prioritized abatement levers using your operational constraints and cost curves. Compare initiatives side by side before you commit capital or supplier programs."
  },
  {
    iconSrc: "/images/axiacarboniq/icons/capability-esg-compliance.svg",
    title: "Compliance & ESG Reporting",
    description:
      "Package disclosures for regulators, frameworks, and investors with consistent definitions and evidence links. Re-run reports when methodologies or factors update."
  },
  {
    iconSrc: "/images/axiacarboniq/icons/capability-forecasting.svg",
    title: "Forecasting & Scenario Modeling",
    description:
      "Stress-test pathways to net-zero with growth, energy price, and grid-mix assumptions. Align finance and sustainability on a single set of scenarios and milestones."
  }
] as const;

export const axiaCarbonIQModules = [
  {
    title: "Emissions Data Hub",
    description: "Central ingestion, quality checks, and governed reference data for all carbon inputs."
  },
  {
    title: "Scope 1/2/3 Tracking Engine",
    description: "Methodology-aware calculations, factors, and allocations across the enterprise."
  },
  {
    title: "AI Reduction Strategy Engine",
    description: "Prioritized levers, what-if analysis, and initiative tracking against targets."
  },
  {
    title: "ESG & Compliance Reporting",
    description: "Framework-aligned packs, narrative context, and submission-ready exports."
  },
  {
    title: "Forecasting & Scenario Modeling",
    description: "Long-range projections, sensitivity analysis, and capital planning views."
  },
  {
    title: "Integration Layer (ERP, IoT, Energy Systems)",
    description: "Connectors for ERP, utilities, SCADA, and spreadsheets with monitored pipelines."
  },
  {
    title: "Dashboards & Analytics",
    description: "Role-based views for leadership, sites, and program owners with drill-down."
  },
  {
    title: "Document & Evidence Repository",
    description: "Store invoices, certificates, and audit artifacts with retention and access control."
  }
] as const;

export const axiaCarbonIQArchitecture = {
  diagramSrc: "/images/axiacarboniq/architecture/architecture.svg",
  diagramAlt:
    "AxiaCarbonIQ architecture: data sources, emissions hub, scope engine, AI reduction, forecasting, reporting, dashboards",
  body: "AxiaCarbonIQ consolidates emissions data from ERP systems, IoT sensors, energy meters, and operational sources into a unified emissions data hub. The Scope 1/2/3 engine calculates carbon impact using standardized methodologies, while the AI reduction strategy engine identifies optimization opportunities and models future scenarios. Dashboards provide real-time visibility into emissions trends, and the reporting layer generates audit-ready ESG and compliance reports. AxiaCarbonIQ integrates seamlessly with enterprise systems to maintain accurate, verifiable sustainability data."
} as const;

export type AxiaCarbonIQPitchIndustry = "manufacturing" | "logistics" | "government" | "corporate" | "education";

export type AxiaCarbonIQIndustryItem =
  | { label: string; kind: "pitch"; icon: AxiaCarbonIQPitchIndustry }
  | { label: string; kind: "img"; iconSrc: string; iconAlt: string };

export const axiaCarbonIQIndustries: readonly AxiaCarbonIQIndustryItem[] = [
  { label: "Manufacturing", kind: "pitch", icon: "manufacturing" },
  { label: "Logistics & Supply Chain", kind: "pitch", icon: "logistics" },
  { label: "Government & Public Sector", kind: "pitch", icon: "government" },
  {
    label: "Energy & Utilities",
    kind: "img",
    iconSrc: "/images/axiacarboniq/icons/industry-energy.svg",
    iconAlt: "Energy generation, grids, and utilities"
  },
  {
    label: "Healthcare",
    kind: "img",
    iconSrc: "/images/axiadoc/icons/industry-healthcare.svg",
    iconAlt: "Hospitals and healthcare systems"
  },
  { label: "Corporate Enterprises", kind: "pitch", icon: "corporate" },
  {
    label: "Hospitality",
    kind: "img",
    iconSrc: "/images/axiadoc/icons/industry-hospitality.svg",
    iconAlt: "Hotels and hospitality groups"
  },
  { label: "Education", kind: "pitch", icon: "education" }
];

export const axiaCarbonIQOutcomes = [
  {
    metric: "Real-time visibility into Scope 1/2/3 emissions",
    text: "Unified dashboards replace spreadsheet silos so teams see the same numbers and trends."
  },
  {
    metric: "Automated data capture reduces manual effort by 60–80%",
    text: "Scheduled integrations and validation cut copy-paste work and lower error risk before audits."
  },
  {
    metric: "Improved ESG compliance with audit-ready reporting",
    text: "Evidence-linked outputs and consistent factors make disclosures faster to defend."
  },
  {
    metric: "AI-driven strategies reduce emissions and operational cost",
    text: "Prioritized initiatives align sustainability with efficiency and procurement decisions."
  },
  {
    metric: "Better forecasting for sustainability planning",
    text: "Scenario models help CFOs and CSOs agree on pathways, budgets, and milestones."
  },
  {
    metric: "Stronger governance with centralized evidence repository",
    text: "Certificates, invoices, and methodology notes stay versioned and permissioned."
  }
] as const;

export const axiaCarbonIQFooterCta = {
  headline: "See AxiaCarbonIQ in Action",
  subtext: "Explore how AxiaCarbonIQ can accelerate your sustainability journey.",
  primary: { label: "Request an AxiaCarbonIQ Demo", href: "/contact" },
  secondary: { label: "Contact Our Team", href: "/contact" }
} as const;
