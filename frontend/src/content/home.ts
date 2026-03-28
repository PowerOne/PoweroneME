import { routes } from "@/lib/routes";

export const homeContent = {
  tagline: "Enterprise-grade mobility and data collection for modern operations.",
  servicesOverview: [
    {
      title: "Enterprise Data Collection",
      description:
        "Mobile data capture with barcode, RFID, and BLE technologies for inspections, audits, maintenance, and field execution.",
      href: "/services/enterprise-data-collection"
    },
    {
      title: "Enterprise Data Management",
      description:
        "Integration, transformation, governance, and master data foundations that improve data quality and decision confidence.",
      href: "/services/enterprise-data-management"
    },
    {
      title: "Enterprise Auditing and Compliance",
      description:
        "Asset audits, inventory cycle counts, compliance tracking, and automated audit workflows designed for enterprise reliability.",
      href: "/services/enterprise-auditing-compliance"
    }
  ],
  whyUs: {
    heading: "Why PowerOneME",
    intro:
      "We combine mobility engineering, data integration, and intelligent automation into practical solutions that improve operations at scale.",
    points: [
      {
        title: "Technology depth",
        text: "Barcode, RFID, BLE, rugged mobility, and AI capabilities delivered as one integrated enterprise stack."
      },
      {
        title: "End-to-end integration",
        text: "Real-time synchronization with ERP, EAM, WMS, and backend systems to remove data silos and manual reconciliation."
      },
      {
        title: "Proven product suite",
        text: "AxiaEAM, AxiaDoc, AxiaWMS, AxiaB2B, and AxiaSchool accelerate implementation and business value."
      },
      {
        title: "Middle East focus",
        text: "Enterprise delivery experience across government, logistics, manufacturing, retail, and education sectors."
      }
    ]
  },
  industries: {
    heading: "Industries we serve",
    intro: "Tailored implementation blueprints for public and private sector organizations across the region.",
    items: [
      { label: "Government", href: "/solutions/government" },
      { label: "Logistics", href: "/solutions/logistics" },
      { label: "Manufacturing", href: "/solutions/manufacturing-industrial" },
      { label: "Retail & Distribution", href: "/solutions/retail-distribution" },
      { label: "Education", href: "/solutions/education" }
    ]
  },
  ctaStrip: {
    heading: "Ready to modernize operations with real-time visibility?",
    body: "Speak with our team to map your mobility, data collection, and AI automation priorities into a practical implementation roadmap.",
    primaryLabel: "Request a Demo",
    primaryHref: routes.contact,
    secondaryLabel: "Explore solutions",
    secondaryHref: routes.solutions
  }
} as const;
