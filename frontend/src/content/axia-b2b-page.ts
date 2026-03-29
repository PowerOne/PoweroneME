/**
 * AxiaB2B product page copy (dedicated product landing).
 */

export const axiaB2bHero = {
  name: "AxiaB2B",
  tagline: "AI-Driven B2B Ordering, Delivery, and Route Optimization",
  subtext:
    "AxiaB2B is a complete B2B commerce platform for customer ordering, delivery execution, route planning, demand forecasting, and ERP-integrated fulfillment. It aligns sales, logistics, and finance on one governed flow from order capture to proof of delivery.",
  primaryCta: { label: "Request an AxiaB2B Demo", href: "/contact" },
  secondaryCta: { label: "Download Product Sheet", href: "/documents/axiab2b-product-sheet.pdf" }
} as const;

export const axiaB2bStripImages = [
  { src: "/images/axiab2b/strip/strip-1.jpg", alt: "Customer ordering portal with catalogs and quick reorder" },
  { src: "/images/axiab2b/strip/strip-2.jpg", alt: "Delivery assignment and dispatcher workspace" },
  { src: "/images/axiab2b/strip/strip-3.jpg", alt: "Route planning and optimization dashboards" },
  { src: "/images/axiab2b/strip/strip-4.jpg", alt: "Order history, trends, and forecasting views" },
  { src: "/images/axiab2b/strip/strip-5.jpg", alt: "Mobile delivery confirmation and exception capture" }
] as const;

export const axiaB2bCapabilities = [
  {
    iconSrc: "/images/axiab2b/icons/capability-ordering-portal.svg",
    title: "Customer Ordering Portal",
    description:
      "Give B2B buyers self-service catalogs, contract pricing, and approval-aware carts. Reduce order errors with validation against credit, availability, and route windows before the job hits the warehouse."
  },
  {
    iconSrc: "/images/axiab2b/icons/capability-delivery-route.svg",
    title: "Delivery & Route Planning",
    description:
      "Build feasible delivery plans with territory rules, vehicle capacity, and time windows. Continuously refine routes as orders change so dispatch stays efficient without spreadsheet gymnastics."
  },
  {
    iconSrc: "/images/axiab2b/icons/capability-forecasting.svg",
    title: "AI-Driven Demand Forecasting",
    description:
      "Blend historical demand, seasonality, and promotions to project SKU and route-level needs. Help planners pre-position stock and labor while explaining variance for commercial review."
  },
  {
    iconSrc: "/images/axiab2b/icons/capability-mobile-delivery.svg",
    title: "Mobile Delivery Execution",
    description:
      "Equip drivers with scan-first workflows, navigation handoff, and proof of delivery. Capture exceptions, photos, and signatures offline-first, then sync status for customers and back-office teams."
  },
  {
    iconSrc: "/images/axiab2b/icons/capability-analytics.svg",
    title: "Order History & Analytics",
    description:
      "Expose order patterns, SLA performance, and customer-level profitability in operational dashboards. Support dispute resolution with immutable timelines from order to delivery."
  },
  {
    iconSrc: "/images/axiab2b/icons/capability-integration.svg",
    title: "ERP & Logistics Integration",
    description:
      "Synchronize orders, shipments, invoices, and inventory with ERP, TMS, and WMS through APIs and event streams—so pricing, tax, and fulfillment never diverge from the system of record."
  }
] as const;

export const axiaB2bModules = [
  {
    title: "Customer Ordering Portal",
    description: "Guided buying, approvals, and contract-aware catalogs for B2B accounts."
  },
  {
    title: "Delivery Scheduling",
    description: "Slot booking, capacity checks, and dispatcher tools for daily runs."
  },
  {
    title: "Route Optimization Engine",
    description: "Heuristics and solvers for distance, priority, and vehicle constraints."
  },
  {
    title: "Mobile Delivery App",
    description: "Driver tasks, POD, and exception capture with offline resilience."
  },
  {
    title: "Order History & Analytics",
    description: "Searchable history, KPIs, and export packs for finance and sales ops."
  },
  {
    title: "Forecasting Engine",
    description: "Models, features, and monitoring for demand and replenishment signals."
  },
  {
    title: "Pricing & Promotions",
    description: "Agreements, tiers, campaigns, and audit-friendly price rationale."
  },
  {
    title: "Integration Layer",
    description: "Adapters for ERP, CRM, TMS, and payment or credit systems."
  }
] as const;

export const axiaB2bArchitecture = {
  diagramSrc: "/images/axiab2b/architecture/architecture.svg",
  diagramAlt:
    "AxiaB2B architecture linking customer portal, API layer, ERP and logistics, route optimization, scheduling, mobile delivery, forecasting, analytics, and reporting",
  body: "AxiaB2B connects customer ordering, delivery execution, and route optimization into a unified, AI-driven platform. Orders flow from the customer portal into the scheduling and route optimization engine, which assigns deliveries based on capacity, geography, and priority. The mobile delivery app captures proof of delivery, exceptions, and real-time status updates. The forecasting engine analyzes order history to predict demand and optimize stock levels. AxiaB2B integrates with ERP and logistics systems to maintain accurate pricing, inventory, and fulfillment data across the enterprise."
} as const;

export type AxiaB2bPitchIndustryIcon = "logistics" | "retail" | "manufacturing" | "government" | "corporate";

export type AxiaB2bIndustryItem =
  | { label: string; kind: "pitch"; icon: AxiaB2bPitchIndustryIcon }
  | { label: string; kind: "img"; iconSrc: string; iconAlt: string };

export const axiaB2bIndustries: readonly AxiaB2bIndustryItem[] = [
  {
    label: "Distribution & Wholesale",
    kind: "img",
    iconSrc: "/images/axiab2b/icons/industry-distribution.svg",
    iconAlt: "Wholesale and distribution fulfillment networks"
  },
  { label: "FMCG & Retail Supply Chains", kind: "pitch", icon: "retail" },
  { label: "Logistics & Last-Mile Delivery", kind: "pitch", icon: "logistics" },
  { label: "Manufacturing Distribution", kind: "pitch", icon: "manufacturing" },
  { label: "Government Supply Programs", kind: "pitch", icon: "government" },
  {
    label: "Healthcare & Pharma Distribution",
    kind: "img",
    iconSrc: "/images/axiab2b/icons/industry-healthcare.svg",
    iconAlt: "Regulated healthcare and pharmaceutical distribution"
  },
  {
    label: "Hospitality Supply Chains",
    kind: "img",
    iconSrc: "/images/axiab2b/icons/industry-hospitality.svg",
    iconAlt: "Hospitality and food-service supply programs"
  },
  { label: "Corporate Procurement", kind: "pitch", icon: "corporate" }
];

export const axiaB2bOutcomes = [
  {
    metric: "30–50% faster order-to-delivery cycles",
    text: "Tighter handoffs from order capture through optimized routes shorten promise-to-POD time."
  },
  {
    metric: "Reduced delivery cost through optimized routing",
    text: "Fewer miles, better truck utilization, and fewer redeliveries improve cost per stop."
  },
  {
    metric: "Higher customer satisfaction with real-time visibility",
    text: "Accurate ETAs and proactive exception updates reduce inbound status calls."
  },
  {
    metric: "Improved forecasting accuracy with AI models",
    text: "Continuous learning from order history sharpens replenishment and promotional planning."
  },
  {
    metric: "Fewer delivery errors and exceptions",
    text: "Scan validation and structured POD cut wrong-item and not-received disputes."
  },
  {
    metric: "Stronger ERP-aligned fulfillment accuracy",
    text: "Bi-directional sync keeps inventory, pricing, and invoices consistent with finance and supply chain."
  }
] as const;

export const axiaB2bFooterCta = {
  headline: "See AxiaB2B in Action",
  subtext: "Explore how AxiaB2B can modernize your ordering and delivery operations.",
  primary: { label: "Request an AxiaB2B Demo", href: "/contact" },
  secondary: { label: "Contact Our Team", href: "/contact" }
} as const;
