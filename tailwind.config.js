/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  darkMode: "class", // or 'media'
  theme: {
    extend: {
      colors: {
        bg: {
          light: "#f8fafc",
          dark: "#0f172a",
        },
        surface: {
          light: "#e7e7e9",
          dark: "#1e293b",
        },
        text: {
          light: "#1e293b",
          dark: "#f1f5f9",
        },
        textMuted: {
          light: "#64748b",
          dark: "#94a3b8",
        },
        border: {
          light: "#e2e8f0",
          dark: "#334155",
        },
        primary: {
          light: "#3b82f6",
          dark: "#101828",
        },
        success: {
          light: "#10b981",
          dark: "#34d399",
        },
        warning: {
          light: "#f59e0b",
          dark: "#fbbf24",
        },
        danger: {
          light: "#ef4444",
          dark: "#f87171",
        },
      },
    },
  },
  plugins: [],
};
