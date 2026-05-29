/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./pages/**/*.{js,jsx}", "./components/**/*.{js,jsx}", "./three/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        orbitron: ["Orbitron", "sans-serif"],
        inter: ["Inter", "sans-serif"]
      },
      colors: {
        void: "#03040b",
        midnight: "#07142f",
        cosmic: "#6d28d9",
        cyan: "#22d3ee",
        nebula: "#ec4899",
        starlight: "#f8fafc"
      },
      boxShadow: {
        neon: "0 0 18px rgba(34, 211, 238, .55), 0 0 46px rgba(236, 72, 153, .25)",
        planet: "inset -18px -16px 32px rgba(0,0,0,.45), 0 0 30px rgba(34,211,238,.28)"
      },
      keyframes: {
        aurora: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" }
        },
        warp: {
          "0%": { opacity: 0, transform: "translateY(16px) scale(.98)", filter: "blur(12px)" },
          "100%": { opacity: 1, transform: "translateY(0) scale(1)", filter: "blur(0)" }
        }
      },
      animation: {
        aurora: "aurora 5s ease infinite",
        warp: "warp .6s ease both"
      }
    }
  },
  plugins: []
};
