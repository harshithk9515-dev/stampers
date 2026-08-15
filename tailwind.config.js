/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        base: {
          950: "#070A0F",
          900: "#0A0E16",
          850: "#0D1220",
          800: "#111827",
          700: "#1A2333",
          600: "#243044",
          500: "#39465C",
        },
        ink: {
          100: "#EEF2F8",
          300: "#C4CEDC",
          500: "#8B99B0",
          700: "#5A6880",
        },
        signal: {
          critical: "#FF3B4E",
          high: "#FF8A2B",
          moderate: "#FFCB3D",
          safe: "#2FD97C",
          info: "#2FC1FF",
        },
      },
      fontFamily: {
        display: ["'Chakra Petch'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(47,193,255,0.15), 0 0 24px rgba(47,193,255,0.08)",
        critGlow: "0 0 0 1px rgba(255,59,78,0.25), 0 0 24px rgba(255,59,78,0.15)",
      },
      animation: {
        "pulse-slow": "pulse 2.4s cubic-bezier(0.4,0,0.6,1) infinite",
        sweep: "sweep 4s linear infinite",
        blink: "blink 1.2s steps(2,start) infinite",
        scanline: "scanline 6s linear infinite",
      },
      keyframes: {
        sweep: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        blink: {
          "50%": { opacity: 0 },
        },
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
      },
    },
  },
  plugins: [],
};
