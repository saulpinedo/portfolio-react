/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#291C3A",
        plum: "#331C52",
        electric: "#8121D0",
        lavender: "#DCCFED",
        ice: "#E1EBED",
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', "Inter", "system-ui", "sans-serif"],
        sans: ["Inter", "system-ui", "Avenir", "Helvetica", "Arial", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        card: "0 12px 32px -8px rgba(41, 28, 58, 0.12)",
        glow: "0 20px 60px -15px rgba(129, 33, 208, 0.45)",
      },
    },
  },
  plugins: [],
};
