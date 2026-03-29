import { routes } from "@/lib/routes";
import { axiaPitchDeckOrder, getAxiaProductById, productDetailHref } from "@/content/products";

export const homeHero = {
  title: "Transforming Enterprise Operations with Mobility, Data, and Intelligent Automation",
  supportingLine:
    "PowerOneME delivers integrated mobility, data collection, and AI-driven automation solutions that help organizations modernize operations, improve accuracy, and accelerate decision-making across every business function.",
  primaryCta: { label: "Request a Demo", href: routes.contact },
  secondaryCta: { label: "Explore Solutions", href: routes.solutions }
} as const;

export type HomeWhyIconId = "integration" | "mobile" | "ai" | "expertise";

export const homeWhyPowerOneME = {
  heading: "Why PowerOneME",
  items: [
    {
      id: "integration" as const,
      title: "Enterprise Integration Discipline",
      description:
        "We connect mobility, operational data, and enterprise systems through structured integration across ERP, EAM, WMS, and governance platforms—so information stays consistent end to end."
    },
    {
      id: "mobile" as const,
      title: "Mobile-First Execution",
      description:
        "Rugged, scan-driven workflows are built for real-world field and warehouse conditions, with resilient capture and synchronization your teams can rely on."
    },
    {
      id: "ai" as const,
      title: "AI-Driven Automation",
      description:
        "Intelligent automation accelerates document handling, analytics, and operational decisions while preserving auditability, policy control, and human oversight."
    },
    {
      id: "expertise" as const,
      title: "Industry-Proven Expertise",
      description:
        "We deliver repeatable outcomes in asset-heavy, regulated, and high-volume environments—helping enterprises worldwide improve visibility, accuracy, and control."
    }
  ] as const
};

export type HomeDeliverIconId = "mobility" | "far" | "audit";

export const homeWhatWeDeliver = {
  heading: "What We Deliver",
  items: [
    {
      id: "mobility" as const,
      title: "Enterprise Mobility Solutions",
      description:
        "End-to-end mobility programs that digitize how people capture, validate, and move operational data at the edge.",
      microBenefits: [
        "Barcode, RFID, and BLE-driven data capture",
        "Rugged devices and field-ready applications",
        "Real-time synchronization with ERP, EAM, and WMS",
        "Higher accuracy and faster operational cycles"
      ] as const
    },
    {
      id: "far" as const,
      title: "Enterprise Fixed Asset Data Collection & FAR Management",
      description:
        "Structured programs to build trustworthy fixed asset registers with verified on-site data and finance-aligned records.",
      microBenefits: [
        "On-site tagging with barcode, QR, and RFID",
        "FAR creation, cleanup, and reconciliation",
        "Depreciation and accounting standards alignment",
        "Integration with ERP, procurement, and finance"
      ] as const
    },
    {
      id: "audit" as const,
      title: "Enterprise Auditing & Compliance",
      description:
        "Digital audit and compliance workflows that improve traceability, reduce manual effort, and strengthen control evidence.",
      microBenefits: [
        "Asset audits and inventory cycle counts",
        "Compliance tracking with consistent documentation",
        "Automated audit workflows and approvals",
        "Reporting ready for internal and external review"
      ] as const
    }
  ] as const
};

const pitchIconByProductId = {
  "axia-eam": "eam",
  "axia-wms": "wms",
  "axia-doc": "doc",
  "axia-b2b": "b2b",
  "axia-school": "school",
  "axia-carboniq": "carbon"
} as const;

export const homeSolutionsSnapshot = {
  heading: "Solutions Snapshot",
  products: axiaPitchDeckOrder.map((id) => {
    const p = getAxiaProductById(id);
    const icon = pitchIconByProductId[id];
    if (!p || !icon) throw new Error(`Home snapshot: missing product or icon for ${id}`);
    return {
      id,
      name: p.name,
      usp: p.valueProposition,
      href: productDetailHref(id),
      icon
    };
  })
} as const;

export type HomeProcessIconId = "assess" | "design" | "deploy";

export const homeHowWeWork = {
  heading: "How We Work",
  steps: [
    {
      id: "assess" as const,
      title: "Assess & Map",
      description:
        "We review processes, data flows, and integration points to establish a clear baseline, priorities, and a practical delivery roadmap."
    },
    {
      id: "design" as const,
      title: "Design & Integrate",
      description:
        "We configure solutions, build integrations and data models, and validate workflows against your enterprise architecture and governance needs."
    },
    {
      id: "deploy" as const,
      title: "Deploy & Support",
      description:
        "We roll out with training and operational readiness, then sustain value through hypercare, managed services, and continuous improvement."
    }
  ] as const
};

export const homeIndustries = {
  heading: "Industries We Serve",
  items: [
    { label: "Manufacturing", href: "/solutions/manufacturing-industrial", icon: "manufacturing" as const },
    { label: "Logistics & Supply Chain", href: "/solutions/logistics", icon: "logistics" as const },
    { label: "Government & Public Sector", href: "/solutions/government", icon: "government" as const },
    { label: "Retail & Distribution", href: "/solutions/retail-distribution", icon: "retail" as const },
    { label: "Education", href: "/solutions/education", icon: "education" as const },
    { label: "Corporate Enterprises", href: routes.solutions, icon: "corporate" as const }
  ] as const
};

export const homeFinalCta = {
  headline: "Ready to Modernize Your Operations?",
  supportingLine:
    "Talk to our experts and explore how PowerOneME can help you build connected, intelligent, and future-ready enterprise systems.",
  primary: { label: "Request a Demo", href: routes.contact },
  secondary: { label: "Contact Us", href: routes.contact }
} as const;
