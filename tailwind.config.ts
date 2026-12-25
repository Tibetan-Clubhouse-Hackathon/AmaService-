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
        maroon: "#7A1F2B",
        saffron: "#E8A020",
        "highland-blue": "#1F5F8B",
        juniper: "#3F6B4F",
        snow: "#F7F9FA",
        charcoal: "#242A30",
      },
    },
  },
  plugins: [],
};
export default config;
