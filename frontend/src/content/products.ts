/** Authoritative copy from docs/business-content.md §5 */

export type AxiaProduct = {
  id: string;
  name: string;
  subtitle: string;
  valueProposition: string;
  keyFeatures: readonly string[];
  modules: readonly string[];
  benefits: readonly string[];
  integrations: readonly string[];
  painPoints: readonly string[];
  ctas: readonly string[];
};

export const axiaProducts: readonly AxiaProduct[] = [
  {
    id: "axia-eam",
    name: "AxiaEAM",
    subtitle: "Enterprise Fixed Asset Management",
    valueProposition:
      "A complete platform for tracking, auditing, and managing enterprise assets using mobile, barcode, and RFID technologies.",
    keyFeatures: [
      "Mobile asset tracking",
      "Barcode and RFID identification",
      "Asset audits and verification",
      "Maintenance and lifecycle management",
      "Real-time dashboards and reporting",
      "Asset tagging and onboarding",
      "Multi-location asset visibility",
      "Automated reconciliation"
    ],
    modules: [
      "Asset Register",
      "RFID/Barcode Tracking",
      "Mobile Audit App",
      "Asset Lifecycle Management",
      "Maintenance Scheduling",
      "Reporting & Analytics"
    ],
    benefits: [
      "Reduced audit time",
      "Improved asset accuracy",
      "Stronger compliance",
      "Lower operational costs",
      "Real-time visibility"
    ],
    integrations: [
      "ERP: SAP, Oracle, Microsoft Dynamics",
      "EAM: IBM Maximo, Infor EAM",
      "Barcode/RFID devices: Zebra, Honeywell",
      "Mobile: Android rugged devices"
    ],
    painPoints: [
      "Manual asset audits",
      "Lost or untracked assets",
      "Inaccurate asset registers",
      "Compliance gaps"
    ],
    ctas: ["Request Demo", "Download Brochure", "Talk to an Expert"]
  },
  {
    id: "axia-doc",
    name: "AxiaDoc",
    subtitle: "AI-Powered Document Management",
    valueProposition:
      "An intelligent document management platform that automates classification, search, retrieval, and workflow processing using AI.",
    keyFeatures: [
      "Intelligent document classification",
      "AI-based search and extraction",
      "Secure cloud or on-premise storage",
      "Workflow automation",
      "Versioning and audit trails",
      "OCR and metadata extraction",
      "Role-based access control"
    ],
    modules: [
      "Document Capture",
      "AI Classification",
      "Metadata Extraction",
      "Workflow Automation",
      "Secure Storage",
      "Audit Logs"
    ],
    benefits: [
      "Faster document retrieval",
      "Reduced manual processing",
      "Improved compliance",
      "Centralized document governance"
    ],
    integrations: ["ERP, CRM, HRMS systems", "Cloud storage providers", "Email ingestion", "OCR engines"],
    painPoints: [
      "Paper-based workflows",
      "Lost or misfiled documents",
      "Slow retrieval",
      "Compliance risks"
    ],
    ctas: ["Request Demo", "Download Brochure", "Talk to an Expert"]
  },
  {
    id: "axia-wms",
    name: "AxiaWMS",
    subtitle: "Warehouse Mobility & Inventory Management",
    valueProposition:
      "A mobile-first warehouse execution system that automates receiving, putaway, picking, packing, and dispatch operations.",
    keyFeatures: [
      "Receiving, putaway, picking, packing",
      "Delivery and dispatch workflows",
      "Barcode/RFID-driven operations",
      "Real-time stock visibility",
      "Mobile-first warehouse execution",
      "Cycle counting",
      "Task management"
    ],
    modules: [
      "Receiving",
      "Putaway",
      "Picking",
      "Packing",
      "Dispatch",
      "Inventory Control",
      "Mobile WMS App"
    ],
    benefits: [
      "Faster warehouse operations",
      "Reduced stock discrepancies",
      "Improved delivery accuracy",
      "Real-time inventory visibility"
    ],
    integrations: ["ERP: SAP, Oracle, Dynamics", "Barcode/RFID devices", "Logistics systems"],
    painPoints: [
      "Manual warehouse processes",
      "Stock inaccuracies",
      "Slow picking/packing",
      "Delivery errors"
    ],
    ctas: ["Request Demo", "Download Brochure", "Talk to an Expert"]
  },
  {
    id: "axia-b2b",
    name: "AxiaB2B",
    subtitle: "B2B Ordering & Delivery Management",
    valueProposition:
      "A complete B2B commerce platform for managing customer orders, deliveries, and route planning with AI-driven forecasting.",
    keyFeatures: [
      "Customer ordering portal",
      "Delivery management",
      "Route planning and tracking",
      "AI-driven demand forecasting",
      "ERP and logistics integration",
      "Order history and analytics"
    ],
    modules: [
      "Customer Portal",
      "Order Management",
      "Delivery Scheduling",
      "Route Optimization",
      "Reporting & Analytics"
    ],
    benefits: [
      "Faster order cycles",
      "Reduced delivery errors",
      "Improved customer satisfaction",
      "Real-time order visibility"
    ],
    integrations: ["ERP systems", "Delivery tracking systems", "Mobile devices"],
    painPoints: [
      "Manual order processing",
      "Delivery delays",
      "Lack of visibility",
      "Inefficient routing"
    ],
    ctas: ["Request Demo", "Download Brochure", "Talk to an Expert"]
  },
  {
    id: "axia-school",
    name: "AxiaSchool",
    subtitle: "AI-Enabled School Management Platform",
    valueProposition:
      "A modern school management system with AI-driven performance analytics, attendance tracking, and digital academic workflows.",
    keyFeatures: [
      "Student information management",
      "Attendance tracking",
      "Performance analytics",
      "Parent-teacher communication",
      "Digital document and exam management",
      "Timetable and scheduling"
    ],
    modules: [
      "Student Information System",
      "Attendance",
      "Performance Analytics",
      "Communication Portal",
      "Document Management",
      "Exams & Assessments"
    ],
    benefits: [
      "Improved academic visibility",
      "Streamlined school operations",
      "Better parent engagement",
      "AI-driven insights"
    ],
    integrations: ["Ministry reporting systems", "Learning management systems", "Communication platforms"],
    painPoints: [
      "Manual attendance",
      "Limited performance insights",
      "Paper-based academic workflows"
    ],
    ctas: ["Request Demo", "Download Brochure", "Talk to an Expert"]
  },
  {
    id: "axia-carboniq",
    name: "AxiaCarbonIQ",
    subtitle: "Sustainability & Emissions Intelligence",
    valueProposition:
      "An enterprise platform for consolidating operational and supply-chain emissions data into governed, audit-ready sustainability reporting and leadership-grade insight.",
    keyFeatures: [
      "Emissions data capture and structured estimation workflows",
      "ESG and sustainability dashboards with drill-down visibility",
      "Integration with ERP, EAM, and operational data sources",
      "Baseline, target, and scenario tracking for improvement programs"
    ],
    modules: [
      "Emissions Inventory",
      "Data Quality & Governance",
      "Reporting & Disclosure Readiness",
      "Dashboards & Analytics",
      "Integration Hub"
    ],
    benefits: [
      "Faster, more consistent sustainability reporting",
      "Stronger data confidence for compliance and assurance",
      "Clear visibility for executives and program owners"
    ],
    integrations: [
      "ERP and enterprise data platforms",
      "EAM / asset and energy-related sources",
      "Document and evidence repositories"
    ],
    painPoints: [
      "Fragmented emissions spreadsheets and manual roll-ups",
      "Slow reporting cycles and weak audit trails",
      "Limited visibility across sites, assets, and suppliers"
    ],
    ctas: ["Request Demo", "Download Brochure", "Talk to an Expert"]
  }
] as const;

export const solutionsOverviewBullets = [
  "Asset management and lifecycle tracking",
  "Warehouse mobility and automation",
  "AI-powered document management",
  "B2B ordering and delivery management",
  "School management and performance analytics",
  "Sustainability and emissions intelligence with AxiaCarbonIQ"
] as const;

export function getAxiaProductById(id: string): AxiaProduct | undefined {
  return axiaProducts.find((p) => p.id === id);
}

/** Pitch-deck card order (docs/business-content.md §5) */
export const axiaPitchDeckOrder = [
  "axia-eam",
  "axia-wms",
  "axia-doc",
  "axia-b2b",
  "axia-school",
  "axia-carboniq"
] as const;

export type AxiaPitchDeckId = (typeof axiaPitchDeckOrder)[number];

export function productDetailHref(productId: string): string {
  return `/solutions/${productId}`;
}
