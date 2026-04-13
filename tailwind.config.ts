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
        bg: {
          DEFAULT: "#08080f",
          surface: "#10101c",
          card: "#16162a",
          elevated: "#1e1e38",
        },
        gold: {
          DEFAULT: "#c9a84c",
          light: "#e8c86a",
          dark: "#9a7a2e",
          muted: "#c9a84c33",
        },
        violet: {
          DEFAULT: "#7c4dff",
          light: "#a47fff",
          dark: "#5a30cc",
          muted: "#7c4dff22",
        },
        ink: {
          DEFAULT: "#e8e8f0",
          muted: "#9090b0",
          faint: "#4a4a6a",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.4s ease forwards",
        "slide-up": "slideUp 0.5s cubic-bezier(0.16,1,0.3,1) forwards",
        "shimmer": "shimmer 2s linear infinite",
        "pulse-gold": "pulseGold 2s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: { from: { opacity: "0" }, to: { opacity: "1" } },
        slideUp: { from: { opacity: "0", transform: "translateY(24px)" }, to: { opacity: "1", transform: "translateY(0)" } },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        pulseGold: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(201,168,76,0)" },
          "50%": { boxShadow: "0 0 24px 4px rgba(201,168,76,0.25)" },
        },
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #c9a84c, #e8c86a, #c9a84c)",
        "card-gradient": "linear-gradient(145deg, #16162a, #1e1e38)",
      },
    },
  },
  plugins: [],
};

export default config;
