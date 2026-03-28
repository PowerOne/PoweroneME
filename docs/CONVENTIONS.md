# PoweroneME – Project Conventions

These conventions must be followed for all code, components, pages, and content generated in this project.

---

## 1. Folder Structure

Use a clean, modular structure:

src/
  app/                # Next.js routes
  components/         # Reusable UI components
  sections/           # Page-level sections (Hero, Services, etc.)
  lib/                # Utilities, helpers
  styles/             # Global styles if needed
  data/               # Static JSON or config data

docs/
  website-spec.md
  CONVENTIONS.md

---

## 2. Component Naming

- Use **PascalCase** for components: `PrimaryButton`, `Navbar`, `HeroSection`
- Use **camelCase** for functions and variables
- Use **kebab-case** for file names: `primary-button.tsx`, `hero-section.tsx`
- Keep components small and focused

---

## 3. TailwindCSS Rules

- Use Tailwind utility classes for all styling
- No inline styles unless absolutely necessary
- Use consistent spacing scale: `p-6`, `py-12`, `gap-8`
- Use consistent rounded corners: `rounded-lg`
- Use consistent shadows: `shadow-md` or `shadow-lg`
- Use responsive classes: `md:`, `lg:`, `xl:`

Color palette (example):
- Primary: `#1B4B8C`
- Secondary: `#0A2540`
- Accent: `#4F9CF9`
- Neutral: `#F5F7FA`, `#E5E7EB`, `#111827`

---

## 4. Typography

Use Tailwind typography scale:
- Headings: `text-4xl`, `text-3xl`, `text-2xl`
- Body: `text-base`, `text-lg`
- Weight: `font-semibold` for headings, `font-medium` for subheadings

Rules:
- Never use more than 3 heading sizes on a page
- Maintain consistent vertical rhythm (spacing between sections)

---

## 5. Layout & Structure

- Use a max-width container: `max-w-7xl mx-auto px-6`
- Use consistent section spacing: `py-20`
- Use grid or flex for layout, avoid absolute positioning unless needed
- Keep pages clean, minimal, enterprise-grade

---

## 6. Reusable Components

Create reusable components for:
- Buttons
- Section headers
- Cards (service cards, solution cards)
- Navigation bar
- Footer
- Form fields

All components must:
- Accept props
- Be responsive
- Follow the color and spacing conventions

---

## 7. Code Style

- Use TypeScript everywhere
- Use async/await for async operations
- Keep functions pure when possible
- Use descriptive variable names
- Add comments for complex logic
- Avoid duplication; extract reusable logic into `lib/`

---

## 8. Content Rules

- Tone: professional, enterprise-focused, concise
- Avoid buzzwords unless meaningful
- Use short paragraphs and bullet points
- Always align with the messaging in `website-spec.md`

---

## 9. Accessibility

- Use semantic HTML
- Add alt text for images
- Ensure keyboard navigation works
- Maintain color contrast

---

## 10. SEO

- Add metadata for each page
- Use descriptive titles and descriptions
- Use proper heading hierarchy (H1 → H2 → H3)

---

These conventions must be followed for all future code and content generated in this project. 
