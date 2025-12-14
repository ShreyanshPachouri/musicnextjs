// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  // Use "class" so you can toggle dark mode with a .dark class on <html> or <body>
  darkMode: ["class"],

  // Tell Tailwind where to look for class names
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],

  theme: {
    extend: {
      // Put your custom colors, fonts, spacing, etc. here
    },
  },

  plugins: [
    // e.g. require("@tailwindcss/typography"), require("@tailwindcss/forms")
  ],
};

export default config;
