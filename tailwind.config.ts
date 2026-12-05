import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Paleta alinhada com o logótipo Doable: azul → roxo sobre navy, limpo e moderno.
        brand: {
          blue: "#2E7CF6",
          indigo: "#5B5BF0",
          violet: "#7C3AED",
          DEFAULT: "#4F5BF0",
          soft: "#EAF0FE",
          tint: "#F4F7FE",
        },
        ink: {
          DEFAULT: "#0E1A33", // navy — títulos / texto principal
          soft: "#586081", // texto secundário
          faint: "#97A0B5",
        },
        bg: "#F4F7FC", // fundo da app
        surface: "#FFFFFF", // cartões
        surface2: "#F7F9FE",
        line: "#E6EBF5",
        success: { DEFAULT: "#10B981", soft: "#DCF6EC" },
        warn: { DEFAULT: "#F59E0B", soft: "#FDF0D6" },
        danger: { DEFAULT: "#EF4444", soft: "#FCE1E1" },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
        "3xl": "1.75rem",
      },
      boxShadow: {
        soft: "0 2px 10px -2px rgba(14, 26, 51, 0.08)",
        card: "0 10px 30px -10px rgba(14, 26, 51, 0.14)",
        lift: "0 20px 48px -14px rgba(47, 124, 246, 0.35)",
        glow: "0 8px 24px -6px rgba(91, 91, 240, 0.45)",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in-fast": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "scale-in": {
          "0%": { opacity: "0", transform: "scale(0.96)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        "thinking-bounce": {
          "0%, 80%, 100%": { transform: "scale(0.6)", opacity: "0.4" },
          "40%": { transform: "scale(1)", opacity: "1" },
        },
        pop: {
          "0%": { transform: "scale(0)", opacity: "0" },
          "60%": { transform: "scale(1.15)" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        "confetti-fall": {
          "0%": { transform: "translateY(-10%) rotate(0deg)", opacity: "1" },
          "100%": { transform: "translateY(520%) rotate(540deg)", opacity: "0" },
        },
        "slide-up": {
          "0%": { transform: "translateY(100%)" },
          "100%": { transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.45s ease-out both",
        "fade-in-fast": "fade-in-fast 0.25s ease-out both",
        "scale-in": "scale-in 0.3s ease-out both",
        "thinking-bounce": "thinking-bounce 1.4s ease-in-out infinite",
        pop: "pop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) both",
        "slide-up": "slide-up 0.3s cubic-bezier(0.22, 1, 0.36, 1) both",
      },
    },
  },
  plugins: [],
};

export default config;
