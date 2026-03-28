export const mobilityService = {
  heroTitle: "Enterprise Data Collection",
  heroDescription:
    "Capture reliable operational data at the source using barcode, RFID, BLE, and mobile-first workflows.",
  intro:
    "PowerOneME enables enterprise-grade data capture for field and operational environments. Our data collection solutions connect mobile devices, scanning technologies, and backend systems so teams can execute faster with fewer errors.",
  pillars: [
    {
      title: "Mobile data capture",
      bullets: [
        "Barcode, RFID, and BLE-enabled capture workflows",
        "Mobile-first forms for inspections, audits, and maintenance",
        "Rugged mobility support for demanding environments",
        "Accurate point-of-activity data collection"
      ]
    },
    {
      title: "Field mobility execution",
      bullets: [
        "Task-based workflows for distributed teams",
        "Operational visibility from field to control teams",
        "Real-time data synchronization and offline fallback modes",
        "Integration-ready design for enterprise process continuity"
      ]
    },
    {
      title: "Enterprise system integration",
      bullets: [
        "Synchronization with ERP, EAM, WMS, and backend systems",
        "Reduced manual handoffs and duplicate entry",
        "Higher data consistency across operational applications",
        "Faster reporting and decision cycles"
      ]
    }
  ],
  closing:
    "The result is faster execution, improved data accuracy, and reliable digital workflows from field operations to enterprise reporting."
} as const;

export const dataManagementService = {
  heroTitle: "Enterprise Data Management",
  heroDescription:
    "Build trusted data foundations that improve decisions, compliance, and business agility—without slowing teams down.",
  intro:
    "PowerOneME builds trusted enterprise data foundations through integration, governance, quality controls, and master data practices that support reliable analytics.",
  pillars: [
    {
      title: "Data integration",
      bullets: [
        "Data integration and transformation across systems",
        "Operational and analytical data flow standardization",
        "Scalable integration pipelines for enterprise growth",
        "Reliable data exchange between business platforms"
      ]
    },
    {
      title: "Data governance",
      bullets: [
        "Centralized data governance frameworks",
        "Ownership and stewardship models for key domains",
        "Policy-based controls for quality and compliance",
        "Improved trust in enterprise reporting"
      ]
    },
    {
      title: "Data quality & MDM",
      bullets: [
        "Data quality improvement programs",
        "Master data management for critical entities",
        "Consistency controls across business systems",
        "Reduced errors and reconciliation overhead"
      ]
    },
    {
      title: "Analytics enablement",
      bullets: [
        "AI-driven analytics enablement",
        "Business-ready data for dashboards and KPIs",
        "Faster insight generation from operational data",
        "Better support for strategic decision-making"
      ]
    }
  ],
  closing:
    "Outcomes include improved data quality, better governance, and higher confidence in operational and strategic decisions."
} as const;

export const auditingService = {
  heroTitle: "Enterprise Auditing and Compliance",
  heroDescription:
    "Automate audit and compliance workflows for assets, inventory, and regulated operations.",
  intro:
    "PowerOneME helps organizations replace manual, fragmented audit processes with structured digital workflows that increase control, traceability, and reporting readiness.",
  pillars: [
    {
      title: "Asset audits",
      bullets: [
        "Barcode and RFID-enabled asset verification",
        "Mobile audit execution with location and status visibility",
        "Reduced manual effort and improved traceability",
        "Faster fixed-asset verification cycles"
      ]
    },
    {
      title: "Inventory cycle counts",
      bullets: [
        "Mobile-first counting workflows",
        "Variance identification and reconciliation support",
        "Improved inventory accuracy across sites",
        "Standardized count execution and evidence capture"
      ]
    },
    {
      title: "Compliance tracking",
      bullets: [
        "Checklist-driven compliance execution",
        "Automated workflow steps and approvals",
        "Digital records for audit trails and inspections",
        "Clear status tracking across teams and locations"
      ]
    }
  ],
  closing:
    "The result is stronger compliance posture, faster audit cycles, and high-confidence reporting for operational and regulatory stakeholders."
} as const;

export const servicesIndexCards = [
  {
    title: "Enterprise Data Collection",
    description:
      "Mobile data capture using barcode, RFID, and BLE for inspections, audits, maintenance, and field operations.",
    href: "/services/enterprise-data-collection",
    cta: "Explore data collection"
  },
  {
    title: "Enterprise Data Management",
    description:
      "Data integration, transformation, governance, quality improvement, and MDM for trusted enterprise decisions.",
    href: "/services/enterprise-data-management",
    cta: "Explore data management"
  },
  {
    title: "Enterprise Auditing and Compliance",
    description:
      "Asset audits, inventory cycle counts, compliance tracking, and automated audit workflows.",
    href: "/services/enterprise-auditing-compliance",
    cta: "Explore auditing and compliance"
  }
] as const;
