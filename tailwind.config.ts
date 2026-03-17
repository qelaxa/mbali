import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#2E7D32",
          accent: "#F59E0B",
          cream: "#FAFAF5",
          slate: "#1F2937",
          muted: "#6B7280",
          leaf: "#E8F3E6",
          sand: "#FFF5DE"
        }
      },
      fontFamily: {
        body: ["var(--font-body)"],
        heading: ["var(--font-heading)"]
      },
      boxShadow: {
        card: "0 20px 45px -25px rgba(31, 41, 55, 0.22)",
        soft: "0 16px 40px -24px rgba(46, 125, 50, 0.28)"
      },
      backgroundImage: {
        "radial-glow":
          "radial-gradient(circle at top, rgba(245, 158, 11, 0.18), transparent 30%), radial-gradient(circle at 80% 30%, rgba(46, 125, 50, 0.16), transparent 28%)"
      },
      maxWidth: {
        "8xl": "90rem"
      }
    }
  },
  plugins: []
};

export default config;
