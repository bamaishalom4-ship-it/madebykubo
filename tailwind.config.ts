import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: "#07080C",
          900: "#0B0D13",
          800: "#12151F",
          700: "#1A1E2C",
        },
        accent: {
          DEFAULT: "#10B981", // Emerald 500
          light: "#34D399",   // Emerald 400
          dark: "#059669",    // Emerald 600
          glow: "rgba(16, 185, 129, 0.18)",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Plus Jakarta Sans", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        "accent-glow": "0 0 35px -5px rgba(16, 185, 129, 0.28)",
        "card-hover": "0 20px 40px -15px rgba(0, 0, 0, 0.7), 0 0 25px -5px rgba(16, 185, 129, 0.14)",
      },
    },
  },
  plugins: [],
};

export default config;
