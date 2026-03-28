import type { Config } from "tailwindcss";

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
          50: "#eef5ff",
          100: "#d9e9ff",
          500: "#1f4ed8",
          600: "#1d42bb",
          700: "#1a3698",
          900: "#0f1e4a"
        }
      },
      backgroundImage: {
        "hero-gradient": "linear-gradient(135deg, #0f1e4a 0%, #1f4ed8 100%)"
      }
    }
  },
  plugins: []
};

export default config;
