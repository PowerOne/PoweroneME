/**
 * AxiaSchool product page copy (dedicated product landing).
 */

export const axiaSchoolHero = {
  name: "AxiaSchool",
  tagline: "Modern School Management with AI-Driven Academic Insights",
  subtext:
    "AxiaSchool is a unified school management platform for student information, attendance, performance analytics, digital workflows, communication, and academic governance.",
  primaryCta: { label: "Request an AxiaSchool Demo", href: "/contact" },
  secondaryCta: { label: "Download Product Sheet", href: "/documents/axiaschool-product-sheet.pdf" }
} as const;

export const axiaSchoolStripImages = [
  { src: "/images/axiaschool/strip/strip-1.jpg", alt: "Student information dashboards and roster views" },
  { src: "/images/axiaschool/strip/strip-2.jpg", alt: "Attendance tracking and classroom check-in screens" },
  { src: "/images/axiaschool/strip/strip-3.jpg", alt: "Performance analytics and AI-driven academic insights" },
  { src: "/images/axiaschool/strip/strip-4.jpg", alt: "Timetable and scheduling for classes and resources" },
  { src: "/images/axiaschool/strip/strip-5.jpg", alt: "Parent-teacher messaging and announcement workflows" }
] as const;

export const axiaSchoolCapabilities = [
  {
    iconSrc: "/images/axiaschool/icons/capability-sis.svg",
    title: "Student Information Management",
    description:
      "Maintain a single student record across demographics, guardians, enrollments, and programs. Support transfers, cohorts, and ministry or board reporting without duplicate spreadsheets."
  },
  {
    iconSrc: "/images/axiaschool/icons/capability-attendance.svg",
    title: "Attendance & Behavior Tracking",
    description:
      "Capture period, daily, or activity-based attendance with mobile-friendly tools. Log incidents and positive behavior with workflows that notify the right staff and families on time."
  },
  {
    iconSrc: "/images/axiaschool/icons/capability-analytics.svg",
    title: "AI-Driven Performance Analytics",
    description:
      "Surface trends in attainment, risk, and engagement using consistent gradebook and assessment data. Give teachers and leaders explainable signals to intervene early and celebrate growth."
  },
  {
    iconSrc: "/images/axiaschool/icons/capability-timetable.svg",
    title: "Timetable & Academic Scheduling",
    description:
      "Build conflict-aware timetables for teachers, rooms, and cohorts. Publish changes with clear visibility for students and parents across web and mobile."
  },
  {
    iconSrc: "/images/axiaschool/icons/capability-communication.svg",
    title: "Parent-Teacher Communication",
    description:
      "Replace fragmented channels with threaded conversations, announcements, and translated notices. Keep an auditable history aligned to data protection policies."
  },
  {
    iconSrc: "/images/axiaschool/icons/capability-exams-docs.svg",
    title: "Digital Document & Exam Management",
    description:
      "Run secure digital exams, controlled handouts, and policy documents with versioning. Tie submissions to the gradebook and evidence packs for accreditation visits."
  }
] as const;

export const axiaSchoolModules = [
  {
    title: "Student Information System (SIS)",
    description: "Master student profiles, guardians, enrollments, and statutory returns."
  },
  {
    title: "Attendance & Behavior Module",
    description: "Attendance patterns, interventions, and behavior case management."
  },
  {
    title: "Performance Analytics Engine",
    description: "Models, dashboards, and early-warning views on learner progress."
  },
  {
    title: "Timetable & Scheduling",
    description: "Class, teacher, and room optimization with published calendars."
  },
  {
    title: "Parent-Teacher Communication Portal",
    description: "Secure messaging, notices, and conference scheduling."
  },
  {
    title: "Digital Exams & Document Management",
    description: "Exam delivery, rubrics, and governed document lifecycle."
  },
  {
    title: "Reporting & Dashboards",
    description: "Board, ministry, and operational packs with drill-down."
  },
  {
    title: "Integration Layer",
    description: "ERP, HR/payroll, LMS, SSO, and identity connectors."
  }
] as const;

export const axiaSchoolArchitecture = {
  diagramSrc: "/images/axiaschool/architecture/architecture.svg",
  diagramAlt:
    "AxiaSchool architecture: SIS, API layer, school ERP systems, attendance, analytics, timetable, portals, exams, repository, and reporting",
  body: "AxiaSchool connects student information, attendance, academic performance, and communication into a unified digital platform. The SIS and attendance modules feed into the AI-driven analytics engine, generating insights on performance, behavior, and learning trends. Timetable and scheduling tools streamline academic planning, while the communication portal connects teachers, parents, and administrators. Digital exams and document workflows ensure secure, governed academic processes. AxiaSchool integrates with ERP, HR, and education systems to maintain accurate records and real-time visibility across the institution."
} as const;

export type AxiaSchoolPitchSegmentIcon = "government" | "corporate";

export type AxiaSchoolSegmentItem =
  | { label: string; kind: "pitch"; icon: AxiaSchoolPitchSegmentIcon }
  | { label: string; kind: "img"; iconSrc: string; iconAlt: string };

export const axiaSchoolSegments: readonly AxiaSchoolSegmentItem[] = [
  {
    label: "K–12 Schools",
    kind: "img",
    iconSrc: "/images/axiaschool/icons/segment-k12.svg",
    iconAlt: "Primary and secondary schools"
  },
  {
    label: "International Schools",
    kind: "img",
    iconSrc: "/images/axiaschool/icons/segment-international.svg",
    iconAlt: "International and bilingual school programs"
  },
  {
    label: "Higher Education Institutions",
    kind: "img",
    iconSrc: "/images/axiaschool/icons/segment-higher-ed.svg",
    iconAlt: "Colleges and universities"
  },
  {
    label: "Training & Certification Centers",
    kind: "img",
    iconSrc: "/images/axiaschool/icons/segment-training.svg",
    iconAlt: "Professional training and certification providers"
  },
  { label: "Government Education Programs", kind: "pitch", icon: "government" },
  { label: "Corporate Learning Departments", kind: "pitch", icon: "corporate" }
];

export const axiaSchoolOutcomes = [
  {
    metric: "Improved student performance visibility with AI insights",
    text: "Consistent analytics across assessments help leaders and teachers spot gaps and scale what works."
  },
  {
    metric: "Higher attendance accuracy and behavior tracking",
    text: "Timely capture and workflows reduce truancy blind spots and improve follow-through."
  },
  {
    metric: "Faster academic scheduling and timetable creation",
    text: "Constraint-aware scheduling cuts manual rework when staff, rooms, or programs change."
  },
  {
    metric: "Stronger parent-teacher engagement",
    text: "Structured communication increases response rates and trust without overloading inboxes."
  },
  {
    metric: "Reduced administrative workload through digital workflows",
    text: "Automated forms, routing, and records free teams from paper chase and duplicate entry."
  },
  {
    metric: "Better compliance with audit-ready academic records",
    text: "Versioned documents and activity history support inspections, accreditation, and policy audits."
  }
] as const;

export const axiaSchoolFooterCta = {
  headline: "See AxiaSchool in Action",
  subtext: "Explore how AxiaSchool can modernize your academic and administrative operations.",
  primary: { label: "Request an AxiaSchool Demo", href: "/contact" },
  secondary: { label: "Contact Our Team", href: "/contact" }
} as const;
