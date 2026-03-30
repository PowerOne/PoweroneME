import { routes } from "@/lib/routes";

export const siteConfig = {
  name: "PowerOneME",
  description:
    "Systems integration for enterprise mobility applications, enterprise data collection, and AI-driven automation—serving enterprises across the Middle East with mobility platforms, data management, and digital transformation solutions.",
  contact: {
    email: "sales@poweroneme.com",
    phonePrimary: {
      display: "+971 50 306 0961",
      telHref: "tel:+971503060961"
    },
    phoneSecondary: {
      display: "+971 50 848 1710",
      telHref: "tel:+971508481710"
    },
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
