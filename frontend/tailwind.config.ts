import type { Config } from "tailwindcss";

/** Brand palette from docs/business-content.md §11 */
const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#F5F7FA",
          100: "#E8ECF0",
          200: "#D9DDE2",
          500: "#4F9CF9",
          600: "#1B4B8C",
          700: "#164070",
          900: "#0A2540"
        }
      },
      backgroundImage: {
        "hero-gradient": "linear-gradient(135deg, #0A2540 0%, #1B4B8C 100%)"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
