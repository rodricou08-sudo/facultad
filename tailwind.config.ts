import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#f0f4f9",
          100: "#dbe4f0",
          200: "#b8c8e0",
          300: "#8aa3c9",
          400: "#5a7aae",
          500: "#3d5a8a",
          600: "#2d456e",
          700: "#243758",
          800: "#1a365d",
          900: "#142849",
          950: "#0c1730",
        },
        gold: {
          50: "#fdf9ef",
          100: "#fbf0d4",
          200: "#f6dea4",
          300: "#f0c66a",
          400: "#eaae3f",
          500: "#d69e2e",
          600: "#b87f1f",
          700: "#985f1c",
          800: "#7c4b1d",
          900: "#673e1c",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
