/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        gfa: {
          bg: "#f7f6f2",
          "bg-secondary": "#ffffff",
          panel: "#eef3f8",
          card: "#ffffff",
          accent: "#0f766e",
          glow: "#1d4ed8",
          gold: "#c9842b",
          text: "#102132",
          muted: "#5f7286",
          line: "rgba(16, 33, 50, 0.09)",
        },
      },
      fontFamily: {
        sans: ["Manrope", "system-ui", "sans-serif"],
        display: ["Plus Jakarta Sans", "Manrope", "sans-serif"],
      },
      fontSize: {
        hero: ["5.5rem", { lineHeight: "0.92", fontWeight: "800" }],
        section: ["3.4rem", { lineHeight: "1.04", fontWeight: "700" }],
        cardtitle: ["1.5rem", { lineHeight: "1.2", fontWeight: "700" }],
      },
      backgroundImage: {
        "gradient-heading": "linear-gradient(135deg, #0f766e 0%, #1d4ed8 58%, #c9842b 100%)",
        "gradient-panel":
          "linear-gradient(160deg, rgba(255, 255, 255, 0.95) 0%, rgba(238, 243, 248, 0.95) 100%)",
      },
      boxShadow: {
        "glow-sm": "0 16px 40px rgba(16, 33, 50, 0.08)",
        glow: "0 28px 70px rgba(16, 33, 50, 0.1)",
        "glow-gold": "0 20px 45px rgba(201, 132, 43, 0.14)",
      },
    },
  },
  plugins: [],
};
