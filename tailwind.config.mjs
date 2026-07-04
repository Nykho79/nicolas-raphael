/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        midnight: "#081D2A",
        midnightSoft: "#0D2A3A",
        ivory: "#F8F6F1",
        gold: "#C8A96B",
        graphite: "#1C1F24",
        graphiteSoft: "#4B5563",
        blueSoft: "#AFD0BA",
        line: "rgba(248,246,241,0.16)",
        lineDark: "rgba(28,31,36,0.12)",
      },
      fontFamily: {
        display: ["Playfair Display", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["IBM Plex Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        premium: "0 24px 80px rgba(0, 0, 0, 0.22)",
        soft: "0 18px 50px rgba(8, 29, 42, 0.14)",
      },
    },
  },
  plugins: [],
};
