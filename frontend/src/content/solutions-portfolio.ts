/**
 * Solutions portfolio page copy — aligned with docs/business-content.md §1, §5, §6, §7.
 */

/** Single supporting line under the Solutions headline (hero). */
export const solutionsHero = {
  supportingLine:
    "The Axia portfolio spans assets, warehouse execution, intelligent documents, B2B commerce, education, and sustainability emissions intelligence—built for enterprise integration across the Middle East."
} as const;

/** 2–3 sentence intro below the hero (Axia suite summary). */
export const solutionsIntro = {
  body: "The Axia suite delivers enterprise fixed asset management, warehouse mobility, AI-powered document management, B2B ordering and delivery, school management with performance analytics, and sustainability emissions intelligence with AxiaCarbonIQ. PowerOneME implements these solutions using mobile computing, barcode, RFID, BLE/Bluetooth, and AI-driven automation—with disciplined integration to ERP, EAM, WMS, and backend systems for measurable, audit-ready outcomes."
} as const;

/** Three micro-benefits per product (docs/business-content.md §5). */
export const productPitchHighlights: Record<string, readonly [string, string, string]> = {
  "axia-eam": [
    "Mobile asset tracking with barcode and RFID identification",
    "Asset audits and verification with real-time dashboards",
    "Maintenance, lifecycle management, and automated reconciliation"
  ],
  "axia-wms": [
    "Receiving, putaway, picking, packing, and dispatch workflows",
    "Barcode/RFID-driven operations with real-time stock visibility",
    "Mobile-first execution, cycle counting, and task management"
  ],
  "axia-doc": [
    "Intelligent classification and AI-based search and extraction",
    "Secure cloud or on-premise storage with versioning and audit trails",
    "OCR, metadata extraction, and workflow automation with RBAC"
  ],
  "axia-b2b": [
    "Customer ordering portal with delivery and route management",
    "AI-driven demand forecasting and order history analytics",
    "ERP and logistics integration for end-to-end visibility"
  ],
  "axia-school": [
    "Student information, attendance, and performance analytics",
    "Parent–teacher communication and timetable scheduling",
    "Digital document and exam management in one platform"
  ],
  "axia-carboniq": [
    "Emissions capture and structured estimation workflows",
    "ESG dashboards with integration to ERP and operational data",
    "Baseline, target, and scenario tracking for improvement programs"
  ]
};

export const industriesPitchDeck = [
  { label: "Government", slug: "government" as const },
  { label: "Logistics", slug: "logistics" as const },
  { label: "Manufacturing", slug: "manufacturing-industrial" as const },
  { label: "Retail", slug: "retail-distribution" as const },
  { label: "Education", slug: "education" as const }
] as const;

export const solutionsFooterCta = {
  headline: "Ready to modernize your operations?",
  subline: "Request a demo today.",
  primaryLabel: "Request a Demo"
} as const;
