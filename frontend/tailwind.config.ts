import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#f5f3ee",
        ink: "#172126",
        accent: "#0a6c6d",
        ember: "#b84a2f",
        slate: "#38556b",
      },
      boxShadow: {
        card: "0 18px 40px -22px rgba(23, 33, 38, 0.45)",
      },
      animation: {
        rise: "rise 500ms ease-out both",
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
