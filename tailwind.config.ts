import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: "#F6F2EA",
          dark: "#14130F",
          card: "#FFFDF9",
          "card-dark": "#1C1B16",
          muted: "#EBE5D8",
          "muted-dark": "#23211B",
        },
        ink: {
          DEFAULT: "#1B1A17",
          dark: "#EDE8DF",
          muted: "#6E6B62",
          "muted-dark": "#9C978C",
          faint: "#A5A095",
          border: "rgba(27, 26, 23, 0.12)",
          "border-dark": "rgba(237, 232, 223, 0.12)",
        },
        vermilion: {
          DEFAULT: "#E4572E",
          hover: "#D04922",
          light: "rgba(228, 87, 46, 0.08)",
          faint: "rgba(228, 87, 46, 0.14)",
          dark: "#C23F1A",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Fraunces", "Instrument Serif", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Inter", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      borderRadius: {
        DEFAULT: "6px",
        sm: "4px",
        md: "6px",
        lg: "8px",
      },
      boxShadow: {
        subtle: "0 1px 3px rgba(27, 26, 23, 0.04)",
        stamp: "0 0 0 1px rgba(228, 87, 46, 0.2), 0 2px 8px rgba(228, 87, 46, 0.15)",
        none: "none",
      },
      animation: {
        "stamp-in": "stampIn 220ms cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards",
        "fade-in": "fadeIn 180ms ease-out forwards",
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        stampIn: {
          "0%": { transform: "scale(1.22) rotate(-3deg)", opacity: "0" },
          "70%": { transform: "scale(0.97) rotate(0.5deg)", opacity: "1" },
          "100%": { transform: "scale(1) rotate(0deg)", opacity: "1" },
        },
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(4px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
