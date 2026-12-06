import type { Config } from "tailwindcss";

/**
 * "Graphite / Signal" design tokens.
 * One neutral graphite scale + a single signal accent. No gradients-as-decoration.
 */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        void: "#07080A",
        base: "#0B0C0F",
        raised: "#111317",
        edge: "#1E2127",
        "edge-strong": "#2B2F37",
        text: "#ECEAE4",
        dim: "#A6A9B1",
        faint: "#8A8D96",
        signal: "#C8F135",
        "signal-ink": "#0B0C0F",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: { tag: "0.16em", tightest: "-0.055em" },
      maxWidth: { frame: "88rem" },
    },
  },
  plugins: [],
};

export default config;
