/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        deep: "#07091a",
        surface: "#0f1330",
        surface2: "#161b3d",
        cyan: { DEFAULT: "#22d3ee", glow: "#67e8f9" },
        violet: { DEFAULT: "#a78bfa", glow: "#c4b5fd" },
        lime: { DEFAULT: "#a3e635" },
      },
      fontFamily: {
        display: ['"Space Grotesk"', "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
      boxShadow: {
        glow: "0 0 40px -10px rgba(34,211,238,0.6)",
        violet: "0 0 40px -10px rgba(167,139,250,0.6)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        blink: "blink 1.1s steps(2, start) infinite",
        gradient: "gradient 8s ease infinite",
      },
      keyframes: {
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-12px)" } },
        blink: { "to": { visibility: "hidden" } },
        gradient: { "0%,100%": { backgroundPosition: "0% 50%" }, "50%": { backgroundPosition: "100% 50%" } },
      },
    },
  },
  plugins: [],
};