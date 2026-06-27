import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        portfolio: {
          black: "#05060A",
          charcoal: "#111827",
          panel: "#151924",
          blue: "#38BDF8",
          electric: "#2563EB",
          purple: "#A855F7",
          soft: "#CBD5E1"
        }
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Space Grotesk", "sans-serif"]
      }
    }
  },
  plugins: []
} satisfies Config;
