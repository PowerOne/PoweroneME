export type CaseStudy = {
  slug: string;
  client: string;
  title: string;
  summary: string;
  tags: readonly string[];
  challenge: string;
  approach: readonly string[];
  implementation: readonly string[];
  outcomes: readonly { metric: string; detail: string }[];
  quote?: string;
};

export const caseStudies: readonly CaseStudy[] = [
  {
    slug: "government-asset-audit",
    client: "Government entity",
    title: "Government Asset Audit",
    summary:
      "A government entity implemented AxiaEAM to automate asset tracking and verification, achieving measurable gains in audit speed, visibility, and compliance reporting.",
    tags: ["Government", "AxiaEAM", "Asset audit", "Compliance"],
    challenge:
      "Manual asset audits were slow, error-prone, and difficult to reconcile across departments—limiting visibility and compliance confidence.",
    approach: [
      "Deployed AxiaEAM for mobile asset tracking and barcode/RFID identification",
      "Standardized audit and verification workflows with digital evidence capture",
      "Connected asset status and location data to reporting processes",
      "Aligned roles and approvals to governance requirements"
    ],
    implementation: [
      "Configured asset register structures and mobile audit experiences",
      "Enabled real-time dashboards for audit progress and exceptions",
      "Integrated with existing enterprise systems where required",
      "Trained teams on scan-driven verification and exception handling"
    ],
    outcomes: [
      { metric: "Manual audit time", detail: "95% reduction in manual audit time" },
      { metric: "Visibility", detail: "Real-time visibility of asset locations" },
      { metric: "Compliance", detail: "Improved compliance and reporting" },
      { metric: "Accuracy", detail: "More consistent asset verification records" }
    ]
  },
  {
    slug: "logistics-warehouse-automation",
    client: "Logistics provider",
    title: "Logistics Warehouse Automation",
    summary:
      "A logistics provider deployed AxiaWMS, resulting in faster warehouse execution, fewer stock issues, and improved delivery accuracy.",
    tags: ["Logistics", "AxiaWMS", "Warehouse", "Inventory"],
    challenge:
      "Warehouse operations struggled with manual processes, picking/packing delays, and inventory discrepancies that impacted fulfillment performance.",
    approach: [
      "Implemented AxiaWMS for mobile-first receiving, putaway, picking, packing, and dispatch",
      "Used barcode/RFID-driven operations to improve transaction accuracy",
      "Integrated stock movements with ERP and logistics systems",
      "Introduced task management and cycle counting discipline"
    ],
    implementation: [
      "Rolled out the mobile WMS app across warehouse teams",
      "Configured operational templates aligned to the fulfillment model",
      "Delivered real-time stock visibility dashboards for supervisors",
      "Established exception workflows for inventory variances"
    ],
    outcomes: [
      { metric: "Picking and packing", detail: "40% faster picking and packing" },
      { metric: "Stock discrepancies", detail: "Reduced stock discrepancies" },
      { metric: "Delivery accuracy", detail: "Improved delivery accuracy" },
      { metric: "Visibility", detail: "Real-time inventory visibility" }
    ]
  }
] as const;

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}
