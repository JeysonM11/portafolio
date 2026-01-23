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
          50: '#e6fff5',
          100: '#b3ffe0',
          200: '#80ffcc',
          300: '#4dffb8',
          400: '#1affa3',
          500: '#00ff88',
          600: '#00cc6d',
          700: '#009952',
          800: '#006637',
          900: '#00331c',
        },
        accent: {
          50: '#ffe6f5',
          100: '#ffb3e0',
          200: '#ff80cc',
          300: '#ff4db8',
          400: '#ff1aa3',
          500: '#ff0080',
          600: '#cc0066',
          700: '#99004d',
          800: '#660033',
          900: '#33001a',
        },
        cyber: {
          50: '#e6fcff',
          100: '#b3f5ff',
          200: '#80edff',
          300: '#4de6ff',
          400: '#1adeff',
          500: '#00d4ff',
          600: '#00aacc',
          700: '#008099',
          800: '#005566',
          900: '#002b33',
        },
      },
      animation: {
        'spin-slow': 'spin 8s linear infinite',
      },
    },
  },
  plugins: [],
};
export default config;
