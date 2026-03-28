export type IndustrySlug =
  | "government"
  | "logistics"
  | "manufacturing-industrial"
  | "retail-distribution"
  | "education";

export type IndustryPageContent = {
  label: string;
  heroDescription: string;
  context: string;
  challenges: string[];
  approach: string[];
  outcomes: string[];
  scenario: string;
};

export const industryPages: Record<IndustrySlug, IndustryPageContent> = {
  government: {
    label: "Government and Public Sector",
    heroDescription:
      "Digitize asset, audit, and compliance operations with secure mobility and transparent reporting.",
    context:
      "Government organizations need reliable digital workflows, trusted data, and auditable processes across departments and field teams.",
    challenges: [
      "Manual asset and audit processes with limited traceability",
      "Data silos across departments and legacy systems",
      "Compliance reporting delays and reconciliation overhead",
      "Need for secure, scalable, and policy-aligned digital workflows"
    ],
    approach: [
      "Implement AxiaEAM mobile asset tracking and verification workflows",
      "Integrate asset, audit, and compliance data with core government systems",
      "Apply governance controls for data quality and reporting consistency",
      "Use automation to standardize audit execution and approvals"
    ],
    outcomes: [
      "Faster audit completion and improved compliance readiness",
      "Real-time visibility into asset status and locations",
      "Higher confidence in operational and leadership reporting",
      "Reduced manual effort across verification processes"
    ],
    scenario:
      "A government entity deploys AxiaEAM for asset audits and verification, cutting manual audit effort and improving reporting quality."
  },
  logistics: {
    label: "Logistics and Supply Chain",
    heroDescription:
      "Improve warehouse and delivery execution with mobile workflows, real-time visibility, and integrated operations.",
    context:
      "Supply chain operations require fast, accurate execution across receiving, putaway, picking, packing, and dispatch.",
    challenges: [
      "Manual processes causing picking delays and stock variances",
      "Limited real-time inventory visibility across warehouses",
      "Inconsistent data between warehouse, delivery, and ERP systems",
      "Need for scalable mobile operations for growing volume"
    ],
    approach: [
      "Deploy AxiaWMS for warehouse mobility and execution",
      "Enable barcode and RFID-driven receiving, picking, and dispatch",
      "Integrate stock and transaction data with ERP and logistics systems",
      "Introduce workflow automation for exception handling and tracking"
    ],
    outcomes: [
      "Faster picking and packing execution",
      "Reduced stock discrepancies",
      "Improved delivery accuracy",
      "Higher visibility across warehouse and fulfillment operations"
    ],
    scenario:
      "A logistics provider deploys AxiaWMS to digitize warehouse workflows and improve speed and inventory control."
  },
  "manufacturing-industrial": {
    label: "Manufacturing and Industrial",
    heroDescription:
      "Increase operational control with connected mobility, asset visibility, and compliance-ready audit workflows.",
    context:
      "Industrial operations depend on accurate asset, inventory, and maintenance data to maintain uptime and control operational risk.",
    challenges: [
      "Fragmented maintenance and asset data across systems",
      "Manual audit processes in plant and warehouse environments",
      "Low visibility into mobile field and floor operations",
      "Data quality issues affecting planning and reporting"
    ],
    approach: [
      "Implement mobile-first inspection and maintenance capture workflows",
      "Use barcode/RFID for asset and inventory identification",
      "Integrate operational data with ERP/EAM for lifecycle visibility",
      "Apply governance and compliance controls for audit readiness"
    ],
    outcomes: [
      "Better asset lifecycle tracking and maintenance control",
      "Improved data quality for operational decisions",
      "Faster and more consistent compliance audits",
      "Reduced manual workload for operations teams"
    ],
    scenario:
      "A manufacturing organization mobilizes audits and maintenance workflows with integrated barcode/RFID tracking and centralized reporting."
  },
  "retail-distribution": {
    label: "Retail and Distribution",
    heroDescription:
      "Digitize inventory, warehouse, and delivery processes for speed, accuracy, and customer fulfillment performance.",
    context:
      "Retail and distribution businesses need synchronized inventory, ordering, and delivery operations across channels.",
    challenges: [
      "Inventory inaccuracy across stores and distribution centers",
      "Slow cycle counts and manual reconciliation",
      "Disconnected ordering and delivery systems",
      "Limited visibility into fulfillment and route performance"
    ],
    approach: [
      "Deploy AxiaWMS and AxiaB2B for warehouse and commerce workflows",
      "Enable mobile and scan-driven cycle counts and dispatch operations",
      "Integrate ordering, delivery, and ERP platforms",
      "Use analytics for demand planning and service improvement"
    ],
    outcomes: [
      "Improved stock visibility and control",
      "Faster order fulfillment and delivery execution",
      "Reduced manual reconciliation between systems",
      "Better demand and planning insight"
    ],
    scenario:
      "A distribution business modernizes order-to-delivery operations with AxiaB2B and AxiaWMS integration."
  },
  education: {
    label: "Education",
    heroDescription:
      "Modernize school operations with AI-enabled analytics, digital records, and connected communication workflows.",
    context:
      "Education institutions require secure systems to manage student information, performance, attendance, and parent engagement.",
    challenges: [
      "Fragmented student and academic records",
      "Manual attendance and performance tracking",
      "Limited visibility for administrators and educators",
      "Inefficient communication and document handling"
    ],
    approach: [
      "Implement AxiaSchool for unified student and academic management",
      "Digitize attendance, assessment, and document workflows",
      "Apply AI-enabled performance analytics for timely intervention",
      "Enable communication channels for parents, teachers, and administrators"
    ],
    outcomes: [
      "Improved operational efficiency across school administration",
      "Better performance monitoring and reporting",
      "Stronger engagement between educators and parents",
      "Reduced administrative burden through automation"
    ],
    scenario:
      "A school group deploys AxiaSchool to centralize student data, automate workflows, and improve visibility into performance outcomes."
  }
};

export function isIndustrySlug(value: string): value is IndustrySlug {
  return value in industryPages;
}
