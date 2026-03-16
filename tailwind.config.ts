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
        yume: {
          pink: "#FFB7C5",
          "pink-light": "#FFE4EC",
          "pink-deep": "#FF8FAB",
          lavender: "#C9B8FF",
          "lavender-light": "#EDE8FF",
          mint: "#B8F0E6",
          "mint-light": "#E4FAF6",
          peach: "#FFCBA4",
          "peach-light": "#FFF0E4",
          yellow: "#FFF1A8",
          white: "#FFFAF8",
        },
      },
      fontFamily: {
        rounded: ["M PLUS Rounded 1c", "sans-serif"],
      },
      boxShadow: {
        yume: "0 4px 20px rgba(255, 143, 171, 0.25)",
        "yume-lg": "0 8px 32px rgba(201, 184, 255, 0.3)",
      },
      animation: {
        "pop-in": "popIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
        "fade-out": "fadeOut 0.2s ease-out forwards",
        wiggle: "wiggle 0.4s ease-in-out",
        float: "float 3s ease-in-out infinite",
      },
      keyframes: {
        popIn: {
          "0%": { opacity: "0", transform: "scale(0.8) translateY(8px)" },
          "100%": { opacity: "1", transform: "scale(1) translateY(0)" },
        },
        fadeOut: {
          "0%": { opacity: "1", transform: "scale(1)" },
          "100%": { opacity: "0", transform: "scale(0.85)" },
        },
        wiggle: {
          "0%, 100%": { transform: "rotate(0deg)" },
          "25%": { transform: "rotate(-8deg)" },
          "75%": { transform: "rotate(8deg)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
