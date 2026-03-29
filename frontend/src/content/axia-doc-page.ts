/**
 * AxiaDoc product page copy (dedicated product landing).
 */

export const axiaDocHero = {
  name: "AxiaDoc",
  tagline: "Intelligent Document Management and Workflow Automation",
  subtext:
    "AxiaDoc is an AI-powered document management platform for classification, search, retrieval, workflow automation, audit trails, and enterprise governance. It turns unstructured content into governed, discoverable records with policy-aware access and full traceability.",
  primaryCta: { label: "Request an AxiaDoc Demo", href: "/contact" },
  secondaryCta: { label: "Download Product Sheet", href: "/documents/axiadoc-product-sheet.pdf" }
} as const;

export const axiaDocStripImages = [
  { src: "/images/axiadoc/strip/strip-1.jpg", alt: "Document classification and taxonomy in the AxiaDoc console" },
  { src: "/images/axiadoc/strip/strip-2.jpg", alt: "AI-powered search and metadata extraction results" },
  { src: "/images/axiadoc/strip/strip-3.jpg", alt: "Workflow routing and task dashboards" },
  { src: "/images/axiadoc/strip/strip-4.jpg", alt: "Approval and review screens for controlled documents" },
  { src: "/images/axiadoc/strip/strip-5.jpg", alt: "Audit trail and document version history views" }
] as const;

export const axiaDocCapabilities = [
  {
    iconSrc: "/images/axiadoc/icons/capability-classification.svg",
    title: "Intelligent Classification & Tagging",
    description:
      "Apply machine-assisted classification, taxonomies, and retention labels so documents land in the right category from day one. Reduce manual filing and enforce consistent metadata across the enterprise."
  },
  {
    iconSrc: "/images/axiadoc/icons/capability-search.svg",
    title: "AI-Powered Search & Retrieval",
    description:
      "Find content by meaning, entities, and structured facets—not just filenames. Accelerate discovery for legal, operations, and customer-facing teams with ranked, explainable results."
  },
  {
    iconSrc: "/images/axiadoc/icons/capability-workflow.svg",
    title: "Workflow Automation & Approvals",
    description:
      "Model review, approval, and exception paths with SLAs, escalations, and delegation. Keep regulated processes on rails while giving business users transparent status at every step."
  },
  {
    iconSrc: "/images/axiadoc/icons/capability-storage-versioning.svg",
    title: "Secure Document Storage & Versioning",
    description:
      "Store content in policy-aligned repositories with encryption, immutability options, and full version history. Support legal hold and defensible disposition when records mature."
  },
  {
    iconSrc: "/images/axiadoc/icons/capability-ocr-metadata.svg",
    title: "OCR & Metadata Extraction",
    description:
      "Digitize scans and images with OCR, table detection, and key-value extraction. Populate indexes and downstream systems without re-keying, while preserving confidence scores for QA."
  },
  {
    iconSrc: "/images/axiadoc/icons/capability-governance-audit.svg",
    title: "Governance, RBAC & Audit Trails",
    description:
      "Enforce role-based access, segregation of duties, and fine-grained permissions. Capture who viewed, edited, or approved each artifact for internal audit and external assurance."
  }
] as const;

export const axiaDocModules = [
  {
    title: "Document Repository",
    description: "Centralized vaults with retention, legal hold, and lifecycle policies."
  },
  {
    title: "AI Classification Engine",
    description: "Models and rules that assign types, sensitivity, and routing hints automatically."
  },
  {
    title: "OCR & Extraction Engine",
    description: "High-volume capture with layout-aware parsing and human validation queues."
  },
  {
    title: "Workflow Builder",
    description: "Design sequential and parallel flows with forms, timers, and integrations."
  },
  {
    title: "Review & Approval Module",
    description: "Structured sign-off, comments, and evidence packs for controlled documents."
  },
  {
    title: "Version Control & Audit Trails",
    description: "Immutable activity, compare views, and exportable compliance evidence."
  },
  {
    title: "Search & Retrieval Engine",
    description: "Hybrid lexical and semantic index with security trimming at query time."
  },
  {
    title: "Integration Layer",
    description: "Connectors and APIs for ERP, ECM, CRM, collaboration, and object storage."
  }
] as const;

export const axiaDocArchitecture = {
  diagramSrc: "/images/axiadoc/architecture/architecture.svg",
  diagramAlt:
    "AxiaDoc architecture from ingestion through AI classification, OCR, metadata indexing, workflows, repository, integrations, and reporting",
  body: "AxiaDoc uses an AI-driven architecture that automates document ingestion, classification, metadata extraction, and workflow routing. Documents enter through uploads, scans, email, or APIs, then pass through the AI classification and OCR engine for intelligent tagging and indexing. The workflow automation layer manages routing, approvals, and compliance steps, while the repository maintains secure version control and audit trails. AxiaDoc integrates with ERP, ECM, CRM, and cloud storage systems to maintain a unified document ecosystem with real-time visibility and governance."
} as const;

export type AxiaDocPitchIndustryIcon =
  | "government"
  | "logistics"
  | "manufacturing"
  | "education"
  | "corporate";

export type AxiaDocIndustryItem =
  | { label: string; kind: "pitch"; icon: AxiaDocPitchIndustryIcon }
  | { label: string; kind: "img"; iconSrc: string; iconAlt: string };

export const axiaDocIndustries: readonly AxiaDocIndustryItem[] = [
  { label: "Government & Public Sector", kind: "pitch", icon: "government" },
  { label: "Logistics & Supply Chain", kind: "pitch", icon: "logistics" },
  { label: "Manufacturing", kind: "pitch", icon: "manufacturing" },
  {
    label: "Healthcare",
    kind: "img",
    iconSrc: "/images/axiadoc/icons/industry-healthcare.svg",
    iconAlt: "Healthcare records, policies, and clinical document governance"
  },
  { label: "Education", kind: "pitch", icon: "education" },
  { label: "Corporate Enterprises", kind: "pitch", icon: "corporate" },
  {
    label: "Financial Services",
    kind: "img",
    iconSrc: "/images/axiadoc/icons/industry-financial.svg",
    iconAlt: "Financial services document control and regulatory readiness"
  },
  {
    label: "Hospitality",
    kind: "img",
    iconSrc: "/images/axiadoc/icons/industry-hospitality.svg",
    iconAlt: "Hospitality contracts, SOPs, and operational document workflows"
  }
];

export const axiaDocOutcomes = [
  {
    metric: "60–80% faster document processing",
    text: "Automation from intake through indexing compresses cycle time for high-volume document streams."
  },
  {
    metric: "99% reduction in manual classification effort",
    text: "AI-assisted tagging and rules replace repetitive sorting while keeping human oversight where required."
  },
  {
    metric: "Stronger compliance with audit-ready trails",
    text: "Immutable history, approvals, and access logs support regulators, auditors, and internal control teams."
  },
  {
    metric: "Lower operational cost per document",
    text: "Fewer manual touches and faster retrieval improve fully loaded cost across shared services."
  },
  {
    metric: "Faster approvals and workflow cycles",
    text: "Clear queues, reminders, and mobile-friendly actions keep reviews from stalling in email."
  },
  {
    metric: "Improved accuracy through AI-driven extraction",
    text: "Validated extraction models reduce data entry errors that propagate to ERP, CRM, and case systems."
  }
] as const;

export const axiaDocFooterCta = {
  headline: "See AxiaDoc in Action",
  subtext: "Explore how AxiaDoc can automate and govern your enterprise documents.",
  primary: { label: "Request an AxiaDoc Demo", href: "/contact" },
  secondary: { label: "Contact Our Team", href: "/contact" }
} as const;
