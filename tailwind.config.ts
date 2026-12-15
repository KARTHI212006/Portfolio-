import type { Config } from "tailwindcss";

/**
 * Askane-Inspired Editorial Design Tokens
 * - Warm White (#F5F3EE) primary light ground
 * - Clean White (#FFFFFF) crisp card surfaces
 * - Charcoal (#252525) typography and selected dark showcase sections
 * - Warm Orange (#F07845) & Soft Pink (#E85D86) selective interactive accents
 * - Muted Grey (#77766F) secondary metadata
 */
const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "warm-white": "#F5F3EE",
        charcoal: "#252525",
        "charcoal-surface": "#2F2F2E",
        "charcoal-elevated": "#383836",
        "warm-orange": "#F07845",
        "soft-pink": "#E85D86",
        "clean-white": "#FFFFFF",
        "muted-grey": "#77766F",
        /* Semantic compatibility aliases */
        ink: "#F5F3EE",
        panel: "#FFFFFF",
        line: "rgba(37, 37, 37, 0.12)",
        fg: "#252525",
        muted: "#77766F",
      },
      fontFamily: {
        sans: ['"Inter Variable"', "Inter", "system-ui", "sans-serif"],
        heading: ['"Space Grotesk Variable"', '"Space Grotesk"', '"Inter Variable"', "Inter", "sans-serif"],
        mono: ['"JetBrains Mono"', '"SF Mono"', "Menlo", "monospace"],
      },
      letterSpacing: {
        label: "0.14em",
        editorial: "0.22em",
      },
      boxShadow: {
        editorial: "0 12px 32px -12px rgba(37, 37, 37, 0.09)",
        "editorial-hover": "0 20px 44px -14px rgba(37, 37, 37, 0.14)",
        "dark-card": "0 18px 42px -16px rgba(0, 0, 0, 0.42)",
      },
    },
  },
  plugins: [],
};

export default config;
