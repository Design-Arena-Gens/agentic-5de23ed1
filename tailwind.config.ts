import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        "storm-950": "#0b0f1a",
        "storm-800": "#141b2f",
        "storm-600": "#1f2b47",
        "storm-400": "#4a5e8a",
        "storm-300": "#7d92c4",
        "storm-200": "#a5b8e0"
      },
      fontFamily: {
        heading: ["Poppins", "sans-serif"],
        body: ["Inter", "sans-serif"]
      },
      boxShadow: {
        glow: "0 20px 45px rgba(82, 102, 179, 0.3)"
      }
    }
  },
  plugins: []
};

export default config;
