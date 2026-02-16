import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#fc3231",
          primarySoft: "#fd6665",
          primaryLight: "#fe9a99",
          secondary: "#ff6948",
          secondaryLight: "#ff9a7d",
          accent: "#2198b4",
          accentSoft: "#7ec5cf",
          accentLight: "#b3dfe7",
          dark: "#3c1f20",
          background: "#fefcfb",
          surface: "#ffffff",
          surfaceAlt: "#fff5f5",
          border: "#e8e4e3",
          borderLight: "#f3f0ef",
          // Dark mode neon green theme
          neon: "#00ff88",
          neonDark: "#00cc6a",
          neonGlow: "#00ff88",
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "gradient-primary": "linear-gradient(135deg, #fc3231 0%, #ff6948 100%)",
        "gradient-accent": "linear-gradient(135deg, #2198b4 0%, #7ec5cf 100%)",
        "gradient-neon": "linear-gradient(135deg, #00ff88 0%, #00cc6a 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
