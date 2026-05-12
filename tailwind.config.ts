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
        // Dark academia core palette
        ink: {
          50: "#f5f0e8",
          100: "#e8ddc8",
          200: "#d4c4a0",
          300: "#bfa878",
          400: "#a68c54",
          500: "#8c7040",
          600: "#70562e",
          700: "#543e1e",
          800: "#3a2a10",
          900: "#1e1408",
        },
        parchment: {
          50: "#fdf8f0",
          100: "#f8ede0",
          200: "#f0d9bc",
          300: "#e6c494",
          400: "#d9ac68",
        },
        velvet: {
          50: "#f0eaf5",
          100: "#dfd4ec",
          200: "#c4aad8",
          300: "#a87ec2",
          400: "#8c52ac",
          500: "#722c96",
          600: "#5a1878",
          700: "#430a5c",
          800: "#2c0040",
          900: "#180026",
        },
        rust: {
          400: "#c0613a",
          500: "#a84820",
          600: "#8c3210",
        },
        bg: {
          primary: "#0f0d0a",
          secondary: "#161310",
          tertiary: "#1e1a14",
          card: "#1a1610",
          hover: "#221e18",
          border: "#2a2318",
          subtle: "#2e2820",
        },
      },
      fontFamily: {
        serif: ["'Playfair Display'", "Georgia", "serif"],
        sans: ["'DM Sans'", "system-ui", "sans-serif"],
        mono: ["'DM Mono'", "monospace"],
        display: ["'Cormorant Garamond'", "Georgia", "serif"],
      },
      backgroundImage: {
        "grain": "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.08'/%3E%3C/svg%3E\")",
      },
      animation: {
        "fade-up": "fadeUp 0.5s ease forwards",
        "fade-in": "fadeIn 0.4s ease forwards",
        "shimmer": "shimmer 2s infinite",
        "float": "float 6s ease-in-out infinite",
        "pin-hover": "pinHover 0.3s ease forwards",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      boxShadow: {
        "warm-sm": "0 2px 8px rgba(166, 140, 84, 0.1)",
        "warm-md": "0 4px 20px rgba(166, 140, 84, 0.15)",
        "warm-lg": "0 8px 40px rgba(166, 140, 84, 0.2)",
        "card": "0 4px 24px rgba(0,0,0,0.4)",
        "card-hover": "0 8px 40px rgba(0,0,0,0.6), 0 0 0 1px rgba(166,140,84,0.15)",
        "pin": "0 2px 12px rgba(0,0,0,0.5)",
        "pin-hover": "0 12px 40px rgba(0,0,0,0.7), 0 0 0 1px rgba(166,140,84,0.2)",
      },
    },
  },
  plugins: [],
};
export default config;
