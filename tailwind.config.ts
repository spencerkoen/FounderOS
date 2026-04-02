import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        surface: "#0b1020",
        panel: "#11172b",
        accent: "#67e8f9"
      }
    }
  },
  plugins: []
} satisfies Config;
