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
    client: "Government Entity",
    title: "Government Asset Audit with AxiaEAM",
    summary:
      "Automated asset tracking and verification workflows with mobile capture and real-time visibility.",
    tags: ["Government", "AxiaEAM", "Asset Audit", "Compliance"],
    challenge:
      "Asset audit processes were heavily manual, time-consuming, and difficult to track consistently across departments and locations.",
    approach: [
      "Implemented AxiaEAM for barcode and RFID-enabled asset verification",
      "Digitized field audit workflows with mobile-first execution",
      "Integrated audit records with centralized reporting workflows",
      "Established standardized verification and compliance checkpoints"
    ],
    implementation: [
      "Configured asset lifecycle structures and mobile audit templates",
      "Enabled scan-driven verification and real-time status updates",
      "Applied role-based workflows for auditors and supervisors",
      "Activated dashboards for audit progress and exception tracking"
    ],
    outcomes: [
      { metric: "Manual audit time", detail: "95% reduction in manual audit time" },
      { metric: "Asset visibility", detail: "Real-time visibility of asset locations" },
      { metric: "Compliance", detail: "Improved compliance and reporting readiness" },
      { metric: "Data quality", detail: "Higher consistency in asset verification records" }
    ],
    quote:
      "The shift to digital verification significantly improved control and speed across the entire audit cycle."
  },
  {
    slug: "logistics-warehouse-automation",
    client: "Logistics Provider",
    title: "Logistics Warehouse Automation with AxiaWMS",
    summary:
      "Deployed mobile warehouse workflows for receiving, picking, packing, and dispatch with real-time stock visibility.",
    tags: ["Logistics", "AxiaWMS", "Warehouse Mobility", "Inventory"],
    challenge:
      "Warehouse operations experienced slow picking and packing, stock discrepancies, and limited visibility into execution performance.",
    approach: [
      "Implemented AxiaWMS mobile-first warehouse execution workflows",
      "Enabled barcode and RFID scanning for transaction accuracy",
      "Integrated stock and movement data with enterprise systems",
      "Automated delivery and dispatch workflow stages"
    ],
    implementation: [
      "Configured receiving, putaway, picking, packing, and dispatch process templates",
      "Rolled out mobile devices and scanning operations across warehouse teams",
      "Set up real-time inventory monitoring and exception tracking",
      "Provided operational dashboards for warehouse and delivery supervisors"
    ],
    outcomes: [
      { metric: "Picking and packing", detail: "40% faster picking and packing" },
      { metric: "Stock control", detail: "Reduced stock discrepancies" },
      { metric: "Delivery quality", detail: "Improved delivery accuracy" },
      { metric: "Operational visibility", detail: "Real-time warehouse and stock tracking" }
    ]
  }
] as const;

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}
