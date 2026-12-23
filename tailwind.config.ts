import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        page: "#0c0f14",
        panel: "#14171d",
        edge: "#2a313c",
        fg: "#e6e9ef",
        dim: "#9aa3b2",
        volt: "#c6f24e",
      },
      fontFamily: {
        sans: ["Hanken Grotesk Variable", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      maxWidth: { page: "1120px" },
    },
  },
  plugins: [],
};

export default config;
