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
        parchment: {
          50: "#fdf8f0",
          100: "#f7edd8",
          200: "#edd9b0",
          300: "#e0c080",
          400: "#d4a55a",
          500: "#c4883a",
          600: "#a86e2e",
          700: "#8a5526",
          800: "#6e4220",
          900: "#4a2c14",
        },
        ink: {
          light: "#5c4033",
          DEFAULT: "#2c1810",
          dark: "#1a0f09",
        },
      },
      fontFamily: {
        serif: ["Georgia", "Cambria", "Times New Roman", "serif"],
      },
      animation: {
        "mouth-talk": "mouth-talk 0.3s ease-in-out infinite alternate",
        "fade-in": "fade-in 0.5s ease-out",
        "slide-up": "slide-up 0.4s ease-out",
      },
      keyframes: {
        "mouth-talk": {
          "0%": { d: "path('M 75 138 Q 100 145 125 138')" },
          "100%": { d: "path('M 75 138 Q 100 155 125 138')" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "slide-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
