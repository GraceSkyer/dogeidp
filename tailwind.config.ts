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
        doge: {
          50: '#fef9ec',
          100: '#fcefc9',
          200: '#f9dc8e',
          300: '#f6c453',
          400: '#f3ac29',
          500: '#ed8f12',
          600: '#d16b0c',
          700: '#ad4c0d',
          800: '#8d3b11',
          900: '#743212',
        },
      },
    },
  },
  plugins: [],
};

export default config;

