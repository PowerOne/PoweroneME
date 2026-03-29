import type { MetadataRoute } from "next";
import { caseStudies } from "@/content/case-studies";
import { industryPages, type IndustrySlug } from "@/content/solutions-industries";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.poweroneme.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "/",
    "/about",
    "/services",
    "/services/enterprise-data-collection",
    "/services/enterprise-data-management",
    "/services/enterprise-auditing-compliance",
    "/solutions",
    "/solutions/axia-eam",
    "/solutions/axia-wms",
    "/solutions/axia-doc",
    "/solutions/axia-b2b",
    "/solutions/axia-school",
    "/solutions/axia-carboniq",
    "/technologies",
    "/clients-case-studies",
    "/contact"
  ];

  const industryPaths = (Object.keys(industryPages) as IndustrySlug[]).map(
    (slug) => `/solutions/${slug}`
  );

  const caseStudyPaths = caseStudies.map((c) => `/clients-case-studies/${c.slug}`);

  const all = [...staticPaths, ...industryPaths, ...caseStudyPaths];

  return all.map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date()
  }));
}
