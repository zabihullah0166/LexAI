import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        mono: [
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Monaco",
          "Consolas",
          "monospace",
        ],
      },
      colors: {
        surface: {
          primary: "#FAFAF8",
          secondary: "#F2F2EE",
          tertiary: "#E8E8E2",
        },
        line: {
          DEFAULT: "#E2E2DA",
          strong: "#CECEC4",
        },
        content: {
          primary: "#0D0D0F",
          secondary: "#4A4A52",
          muted: "#9898A6",
        },
        accent: {
          DEFAULT: "#534AB7",
          light: "#EEEDFE",
          dark: "#1A1A2E",
        },
        risk: {
          high: { bg: "#FFF0EE", text: "#C0392B" },
          medium: { bg: "#FFFBEC", text: "#92600A" },
          low: { bg: "#F0FAF5", text: "#1A6840" },
        },
      },
      borderRadius: {
        card: "12px",
        modal: "16px",
      },
      keyframes: {
        "progress-indeterminate": {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
      },
      animation: {
        "progress-indeterminate": "progress-indeterminate 1.4s ease-in-out infinite",
        blink: "blink 1s step-end infinite",
      },
      boxShadow: {
        float: "0 8px 24px rgba(13, 13, 15, 0.08)",
      },
    },
  },
  plugins: [],
};
export default config;
