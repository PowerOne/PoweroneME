export const mobilityService = {
  heroTitle: "Enterprise Data Collection",
  heroDescription:
    "Mobile data capture and field mobility with real-time synchronization to your enterprise backbone.",
  intro:
    "PowerOneME delivers enterprise data collection capabilities that connect mobile computing, barcode scanning, RFID, and BLE technologies to the systems your organization already runs.",
  pillars: [
    {
      title: "Capabilities",
      bullets: [
        "Mobile data capture using barcode, RFID, and BLE",
        "Field mobility solutions for inspections, audits, and maintenance",
        "Real-time synchronization with ERP, EAM, WMS, and backend systems"
      ]
    }
  ],
  closing:
    "Together, these capabilities improve operational accuracy, reduce manual entry, and strengthen visibility from the field to the back office."
} as const;

export const dataManagementService = {
  heroTitle: "Enterprise Data Management",
  heroDescription:
    "Integration, master data, quality, and governance—so reporting and analytics run on data you can trust.",
  intro:
    "Enterprise Data Management from PowerOneME focuses on the foundations that make analytics and compliance sustainable: integrated data, governed definitions, and reliable quality.",
  pillars: [
    {
      title: "Capabilities",
      bullets: [
        "Data integration and transformation",
        "Master data management",
        "Data quality improvement",
        "Centralized data governance"
      ]
    }
  ],
  closing:
    "The outcome is cleaner enterprise data, clearer accountability, and faster, more confident decisions."
} as const;

export const auditingService = {
  heroTitle: "Enterprise Auditing and Compliance",
  heroDescription:
    "Digitize audits, cycle counts, and compliance tracking with automated, traceable workflows.",
  intro:
    "PowerOneME helps organizations move from spreadsheet-heavy audits to structured digital processes that scale across sites and teams.",
  pillars: [
    {
      title: "Capabilities",
      bullets: [
        "Asset audits",
        "Inventory cycle counts",
        "Compliance tracking",
        "Automated audit workflows"
      ]
    }
  ],
  closing:
    "You gain faster audit cycles, stronger evidence trails, and reporting that holds up to operational and regulatory scrutiny."
} as const;

export const servicesIndexCards = [
  {
    title: "Enterprise Data Collection",
    description:
      "Mobile data capture using barcode, RFID, and BLE; field mobility; real-time sync with ERP, EAM, WMS, and backend systems.",
    href: "/services/enterprise-data-collection",
    cta: "Explore data collection"
  },
  {
    title: "Enterprise Data Management",
    description:
      "Data integration and transformation, master data management, data quality improvement, and centralized data governance.",
    href: "/services/enterprise-data-management",
    cta: "Explore data management"
  },
  {
    title: "Enterprise Auditing and Compliance",
    description: "Asset audits, inventory cycle counts, compliance tracking, and automated audit workflows.",
    href: "/services/enterprise-auditing-compliance",
    cta: "Explore auditing and compliance"
  }
] as const;
