/**
 * Services page — pitch-deck layout copy (aligned with enterprise offerings;
 * capabilities reflect PowerOneME delivery areas including EAM, data collection, integration, and GRC).
 */

import type { ServicePitchIconName } from "@/lib/service-pitch-types";

export const servicesHero = {
  title: "Our Services",
  supportingLine:
    "Implementation, integration, and ongoing support that modernize how you manage assets, warehouses, documents, and field operations—with measurable gains in visibility and control."
} as const;

export const servicesIntro = {
  body: "We help organizations modernize, digitize, and optimize their operations through integrated technology solutions. From enterprise asset management to warehouse automation and document workflows, we deliver systems that improve visibility, accuracy, and control across your entire business."
} as const;

export type ServicePitchItem = {
  id: string;
  icon: ServicePitchIconName;
  title: string;
  description: string;
  capabilities: readonly string[];
};

export const servicePitchBlocks: readonly ServicePitchItem[] = [
  {
    id: "eam",
    icon: "eam",
    title: "Enterprise Asset Management (EAM)",
    description:
      "We support organizations in gaining full control over their physical assets throughout their lifecycle.",
    capabilities: [
      "EAM/CMMS implementation and configuration",
      "Asset lifecycle planning and optimization",
      "Preventive and predictive maintenance setup",
      "Mobile maintenance solutions for field teams",
      "Integration with ERP, procurement, and finance systems"
    ]
  },
  {
    id: "far",
    icon: "far",
    title: "Fixed Asset Tagging & FAR Development",
    description:
      "Accurate asset data is the foundation of strong financial and operational control.",
    capabilities: [
      "On-site asset tagging (Barcode, QR, RFID)",
      "Comprehensive fixed asset data collection",
      "Fixed Asset Register (FAR) creation and cleanup",
      "Asset verification and reconciliation",
      "Depreciation alignment with accounting standards"
    ]
  },
  {
    id: "warehouse",
    icon: "warehouse",
    title: "Warehouse Data Collection & Automation",
    description:
      "We help warehouses move from manual processes to real-time, data-driven operations.",
    capabilities: [
      "Warehouse process mapping and optimization",
      "Mobile scanning and data capture solutions",
      "RFID portals and automated inventory tracking",
      "Cycle count automation and accuracy improvement",
      "Integration with WMS, ERP, and logistics systems"
    ]
  },
  {
    id: "document",
    icon: "document",
    title: "Document & Workflow Management",
    description:
      "Transform paper-heavy processes into efficient, digital workflows.",
    capabilities: [
      "DMS/ECM implementation",
      "Digital forms and e-signature solutions",
      "Workflow automation for approvals and compliance",
      "Records digitization, indexing, and secure archival",
      "Policy, SOP, and compliance document control"
    ]
  },
  {
    id: "integration",
    icon: "integration",
    title: "Systems Integration & Data Intelligence",
    description:
      "We connect your systems so your data works together — not in silos.",
    capabilities: [
      "ERP–EAM–WMS integration",
      "API development and middleware solutions",
      "Master Data Management (MDM)",
      "Data cleansing and standardization",
      "Dashboards and analytics for operational insights"
    ]
  },
  {
    id: "field",
    icon: "field",
    title: "Field Operations & Maintenance Solutions",
    description:
      "Empower field teams with tools that improve productivity and service quality.",
    capabilities: [
      "Mobile work order management",
      "Offline data capture for remote sites",
      "Technician routing and scheduling",
      "Condition monitoring and IoT sensor integration"
    ]
  },
  {
    id: "grc",
    icon: "grc",
    title: "Governance, Risk & Compliance (GRC)",
    description:
      "Strengthen internal controls and meet regulatory requirements with confidence.",
    capabilities: [
      "Fixed-asset compliance audits",
      "IT asset management (ITAM)",
      "Security and access control assessments",
      "Audit-ready documentation and reporting"
    ]
  },
  {
    id: "managed",
    icon: "managed",
    title: "Managed Services & Ongoing Support",
    description:
      "We stay with you beyond implementation to ensure long-term success.",
    capabilities: [
      "Continuous asset data updates and tagging",
      "Warehouse device and scanning workflow support",
      "DMS administration and workflow updates",
      "System monitoring, helpdesk, and technical support"
    ]
  }
] as const;

export const servicesWhyUs = {
  heading: "Why Choose Us",
  lead:
    "PowerOneME combines systems integration depth with practical delivery experience across asset-heavy and regulated environments.",
  bullets: [
    "Deep expertise across EAM, WMS, ECM, and integration",
    "Proven methodologies for data accuracy and operational efficiency",
    "Industry-specific experience across manufacturing, logistics, healthcare, government, and more",
    "Commitment to delivering measurable improvements in visibility, control, and productivity"
  ] as const
};

export const servicesFooterCta = {
  headline: "Ready to transform your operations?",
  subline: "Request a demo today.",
  primaryLabel: "Request a Demo"
} as const;
