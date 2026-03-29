/**
 * AxiaWMS product page copy (dedicated product landing).
 */

export const axiaWmsHero = {
  name: "AxiaWMS",
  tagline: "Mobile-First Warehouse Execution for Modern Supply Chains",
  subtext:
    "AxiaWMS is a mobile-first, scan-driven warehouse execution platform for receiving, putaway, picking, packing, dispatch, and cycle counting. It delivers real-time stock visibility and tight integration with your ERP or WMS of record.",
  primaryCta: { label: "Request an AxiaWMS Demo", href: "/contact" },
  secondaryCta: { label: "Download Product Sheet", href: "/documents/axiawms-product-sheet.pdf" }
} as const;

export const axiaWmsStripImages = [
  { src: "/images/axiawms/strip/strip-1.jpg", alt: "Mobile scanning workflows on the warehouse floor" },
  { src: "/images/axiawms/strip/strip-2.jpg", alt: "Receiving and putaway operations" },
  { src: "/images/axiawms/strip/strip-3.jpg", alt: "Picking and packing execution screens" },
  { src: "/images/axiawms/strip/strip-4.jpg", alt: "Dispatch and outbound logistics workflows" },
  { src: "/images/axiawms/strip/strip-5.jpg", alt: "Real-time warehouse dashboards and KPIs" }
] as const;

export const axiaWmsCapabilities = [
  {
    iconSrc: "/images/axiawms/icons/capability-receiving-putaway.svg",
    title: "Receiving & Putaway",
    description:
      "Digitize inbound with directed putaway, license plating, and validation against ASN or PO. Reduce dock-to-stock time while preserving lot, batch, and serial traceability."
  },
  {
    iconSrc: "/images/axiawms/icons/capability-pick-pack-dispatch.svg",
    title: "Picking, Packing & Dispatch",
    description:
      "Orchestrate wave, batch, and cluster picking with scan confirmation at every step. Streamline packing verification and load-out for fewer errors and faster cut-off compliance."
  },
  {
    iconSrc: "/images/axiawms/icons/capability-cycle-count.svg",
    title: "Mobile Cycle Counting",
    description:
      "Run ABC, spot, and wall-to-wall counts with guided tasks and blind or verified modes. Close variances with supervisor workflows tied to the stock ledger."
  },
  {
    iconSrc: "/images/axiawms/icons/capability-barcode-rfid.svg",
    title: "Barcode/RFID-Driven Execution",
    description:
      "Standardize operations on rugged scanners and validated decode rules. Support high-volume scanning with consistent location, SKU, and quantity confirmation."
  },
  {
    iconSrc: "/images/axiawms/icons/capability-stock-visibility.svg",
    title: "Real-Time Stock Visibility",
    description:
      "Expose on-hand, allocated, and available balances by location and status. Give supervisors and planners a live view of warehouse activity without batch lag."
  },
  {
    iconSrc: "/images/axiawms/icons/capability-erp-integration.svg",
    title: "ERP/WMS Integration Layer",
    description:
      "Synchronize masters, orders, and inventory transactions with ERP or host WMS through APIs, events, and resilient sync—so execution stays aligned with finance and supply chain."
  }
] as const;

export const axiaWmsModules = [
  { title: "Receiving", description: "ASN validation, GRN capture, and quality holds at the dock." },
  { title: "Putaway", description: "Directed moves from staging to bin with scan confirmation." },
  { title: "Picking", description: "Order-driven picks with path optimization and substitution rules." },
  { title: "Packing", description: "Cartonization, label print, and shipment verification." },
  { title: "Dispatch", description: "Load planning, gate checks, and proof of dispatch." },
  { title: "Cycle Counting", description: "Scheduled and ad-hoc counts with recount and approval." },
  { title: "Stock Adjustments", description: "Controlled adjustments with reason codes and audit trail." },
  { title: "Mobile App", description: "Offline-capable execution UI for every warehouse role." },
  { title: "Barcode/RFID Engine", description: "Device profiles, symbologies, and validation services." },
  { title: "Reporting & Dashboards", description: "Productivity, accuracy, and inventory health analytics." },
  { title: "Integration Layer", description: "Connectors and message flows to ERP, TMS, and host WMS." }
] as const;

export const axiaWmsArchitecture = {
  diagramSrc: "/images/axiawms/architecture/architecture.svg",
  diagramAlt:
    "AxiaWMS architecture: mobile app, API layer, barcode and RFID engine, warehouse tasks, stock ledger, ERP or WMS, and reporting dashboards",
  body: "AxiaWMS connects scan-driven mobile execution to a governed API tier that orchestrates warehouse tasks against a unified stock ledger. The barcode and RFID engine validates every transaction at the edge, while receiving, picking, packing, and dispatch workflows post in real time. Bi-directional integration with ERP or host WMS keeps orders, masters, and inventory aligned, and the reporting layer turns operational signals into dashboards and audit-ready trails for leadership and compliance teams."
} as const;

export type AxiaWmsPitchIndustryIcon = "logistics" | "retail" | "manufacturing" | "government" | "corporate";

export type AxiaWmsIndustryItem =
  | { label: string; kind: "pitch"; icon: AxiaWmsPitchIndustryIcon }
  | { label: string; kind: "img"; iconSrc: string; iconAlt: string };

export const axiaWmsIndustries: readonly AxiaWmsIndustryItem[] = [
  { label: "Logistics & Supply Chain", kind: "pitch", icon: "logistics" },
  {
    label: "Distribution Centers",
    kind: "img",
    iconSrc: "/images/axiawms/icons/industry-distribution.svg",
    iconAlt: "High-volume distribution and cross-dock operations"
  },
  { label: "Retail Warehousing", kind: "pitch", icon: "retail" },
  { label: "Manufacturing Warehouses", kind: "pitch", icon: "manufacturing" },
  { label: "Government Stores", kind: "pitch", icon: "government" },
  {
    label: "Healthcare Supply Chains",
    kind: "img",
    iconSrc: "/images/axiawms/icons/industry-healthcare.svg",
    iconAlt: "Healthcare distribution and regulated stock handling"
  },
  {
    label: "Hospitality Supply Chains",
    kind: "img",
    iconSrc: "/images/axiawms/icons/industry-hospitality.svg",
    iconAlt: "Hospitality and food-service supply operations"
  },
  { label: "Corporate Warehousing", kind: "pitch", icon: "corporate" }
];

export const axiaWmsOutcomes = [
  {
    metric: "40–70% faster picking and packing",
    text: "Directed tasks, scan validation, and fewer paper handoffs compress pick paths and pack station cycle times."
  },
  {
    metric: "99% stock accuracy with mobile execution",
    text: "Real-time confirmation at bin and carton level reduces silent drift between the floor and the system of record."
  },
  {
    metric: "Reduced mis-picks and dispatch errors",
    text: "Systematic verification before load-out cuts wrong-SKU shipments and customer claims."
  },
  {
    metric: "Faster receiving and putaway cycles",
    text: "Dock-to-available workflows with clear task ownership shorten turnaround and improve slot utilization."
  },
  {
    metric: "Real-time visibility across warehouse operations",
    text: "Supervisors and planners see backlog, productivity, and exceptions without waiting for end-of-shift reports."
  },
  {
    metric: "Lower operational cost per order",
    text: "Higher throughput per labor hour and fewer rework touches improve unit economics at scale."
  }
] as const;

export const axiaWmsFooterCta = {
  headline: "See AxiaWMS in Action",
  subtext: "Explore how AxiaWMS can modernize your warehouse operations.",
  primary: { label: "Request an AxiaWMS Demo", href: "/contact" },
  secondary: { label: "Contact Our Team", href: "/contact" }
} as const;
