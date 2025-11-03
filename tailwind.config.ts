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
        gold: "#D4AF37",
        "gold-light": "#F4E5B8",
        "gold-dark": "#B8941F",
      },
      fontFamily: {
        playfair: ["Playfair Display", "serif"],
        bebas: ["Bebas Neue", "sans-serif"],
      },
      boxShadow: {
        "gold-glow": "0 0 20px rgba(212, 175, 55, 0.5)",
        "gold-glow-lg": "0 0 40px rgba(212, 175, 55, 0.6)",
      },
    },
  },
  plugins: [],
};
export default config;
