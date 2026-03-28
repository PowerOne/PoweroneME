import { routes } from "@/lib/routes";

export const siteConfig = {
  name: "PowerOneME",
  description:
    "Systems integration partner for enterprise mobility, data collection, and AI-driven automation across the Middle East.",
  contact: {
    email: "info@poweroneme.com",
    phone: "+971 (placeholder)",
    location: "Abu Dhabi, UAE"
  },
  nav: [
    { label: "Home", href: routes.home },
    { label: "About", href: routes.about },
    { label: "Services", href: routes.services },
    { label: "Solutions", href: routes.solutions },
    { label: "Technologies", href: routes.technologies },
    { label: "Clients & Case Studies", href: routes.caseStudies },
    { label: "Contact", href: routes.contact }
  ]
} as const;
