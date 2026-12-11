import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#38618C",
          950: "#2D4F73",
          900: "#38618C",
          800: "#4875A3",
          700: "#5C89B8",
        },
        brand: {
          blue: "#3B6E9C",
          steel: "#5584B0",
          gold: "#B89352",
          "gold-light": "#D1B072",
          mustard: "#C89D46",
          "mustard-light": "#DEC078",
          "mustard-dark": "#A67F32",
          sage: "#5E8074",
          "sage-light": "#7FA195",
          "sage-dark": "#446157",
          brick: "#9E6A52",
          concrete: "#D8DDE5",
          "green-natural": "#5E765A",
          "green-success": "#16855B",
          "red-error": "#B42318",
        },
        surface: {
          mist: "#EAF2FF",
          ice: "#F7FAFF",
          subtle: "#F1F5F9",
          card: "#FFFFFF",
        },
        muted: {
          slate: "#334155",
          DEFAULT: "#64748B",
          light: "#94A3B8",
          border: "#E2E8F0",
        },
      },
      fontFamily: {
        sans: ["var(--font-exo)", "Exo", "sans-serif"],
        heading: ["var(--font-exo)", "Exo", "sans-serif"],
        display: ["var(--font-exo)", "Exo", "sans-serif"],
        serif: ["var(--font-exo)", "Exo", "sans-serif"],
        exo: ["var(--font-exo)", "Exo", "sans-serif"],
        "space-grotesk": ["var(--font-space-grotesk)", "'Space Grotesk'", "sans-serif"],
        mono: ["var(--font-space-grotesk)", "'Space Grotesk'", "'SF Mono'", "Consolas", "Monaco", "monospace"],
        ibm: ["var(--font-space-grotesk)", "'Space Grotesk'", "'SF Mono'", "Consolas", "Monaco", "monospace"],
        // Fallbacks & legacy aliases mapped cleanly
        playfair: ["var(--font-exo)", "Exo", "sans-serif"],
        roboto: ["var(--font-space-grotesk)", "'Space Grotesk'", "sans-serif"],
        manrope: ["var(--font-space-grotesk)", "'Space Grotesk'", "sans-serif"],
        dm: ["var(--font-exo)", "Exo", "sans-serif"],
        migra: ["var(--font-exo)", "Exo", "sans-serif"],
        reckless: ["var(--font-exo)", "Exo", "sans-serif"],
        poppins: ["var(--font-space-grotesk)", "'Space Grotesk'", "sans-serif"],
        baskerville: ["var(--font-exo)", "Exo", "sans-serif"],
        cormorant: ["var(--font-exo)", "Exo", "sans-serif"],
        cinzel: ["var(--font-exo)", "Exo", "sans-serif"],
        jakarta: ["var(--font-space-grotesk)", "'Space Grotesk'", "sans-serif"],
        inter: ["var(--font-space-grotesk)", "'Space Grotesk'", "sans-serif"],
        script: ["var(--font-exo)", "Exo", "sans-serif"],
      },
      maxWidth: {
        "8xl": "88rem",
      },
      boxShadow: {
        subtle: "0 1px 3px rgba(11, 31, 58, 0.05), 0 1px 2px rgba(11, 31, 58, 0.03)",
        card: "0 4px 20px -2px rgba(11, 31, 58, 0.06), 0 2px 6px -1px rgba(11, 31, 58, 0.03)",
        elevated: "0 12px 32px -4px rgba(11, 31, 58, 0.1), 0 4px 12px -2px rgba(11, 31, 58, 0.05)",
        blueprint: "0 0 0 1px rgba(21, 94, 239, 0.15), 0 8px 24px -4px rgba(21, 94, 239, 0.08)",
      },
      backgroundImage: {
        "grid-pattern": "linear-gradient(to right, rgba(11, 31, 58, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(11, 31, 58, 0.04) 1px, transparent 1px)",
        "grid-pattern-dark": "linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};

export default config;
