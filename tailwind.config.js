const defaultTheme = require("tailwindcss/defaultTheme");

module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx,svg}", "./public/index.html"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Snowplow purple; DEFAULT keeps the existing `primary` utilities working.
        primary: {
          DEFAULT: "#6638b8",
          50: "#f5f1fc",
          100: "#ebe3f8",
          200: "#d6c6f1",
          300: "#b89ce6",
          400: "#9a72d8",
          500: "#7d4fc9",
          600: "#6638b8",
          700: "#552e9a",
          800: "#46277d",
          900: "#3a2266",
        },
      },
      fontFamily: {
        sans: ["Inter", ...defaultTheme.fontFamily.sans],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "Liberation Mono", "monospace"],
      },
      keyframes: {
        "toast-in": {
          from: { opacity: "0", transform: "translate(-50%, 0.5rem)" },
          to: { opacity: "1", transform: "translate(-50%, 0)" },
        },
      },
      animation: {
        "toast-in": "toast-in 150ms ease-out",
      },
    },
  },
  plugins: [require("@tailwindcss/forms")],
};
