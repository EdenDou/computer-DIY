import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        carbon: "#09090b",
        panel: "rgba(24,24,27,0.42)",
        line: "rgba(63,63,70,0.8)",
        neon: "#3b82f6",
        volt: "#60a5fa",
        danger: "#ff4d6d",
        cyber: "#93c5fd"
      },
      boxShadow: {
        glow: "0 0 20px rgba(59, 130, 246, 0.3)",
        panel: "0 24px 80px rgba(0, 0, 0, 0.45)"
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
