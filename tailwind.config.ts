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
        primary: {
          DEFAULT: "#FFD600",
          light: "#FFF9C4",
          dark: "#F9A825",
        },
        dark: "#1a1a1a",
        accent: {
          red: "#FF6B6B",
          teal: "#4ECDC4",
        },
      },
    },
  },
  plugins: [],
};

export default config;
