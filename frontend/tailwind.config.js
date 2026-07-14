/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0B1220",
          light: "#121B2E",
          border: "#243248",
        },
        paper: "#F7F7F5",
        emerald: {
          DEFAULT: "#1F7A5C",
          dark: "#175E46",
          light: "#E8F3EF",
        },
        gold: {
          DEFAULT: "#C9922B",
          light: "#F7ECD8",
        },
        slate: {
          muted: "#8B96A8",
        },
      },
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
    },
  },
  plugins: [],
}
