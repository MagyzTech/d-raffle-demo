const scrollbar = require("tailwind-scrollbar-hide");
const forms = require("@tailwindcss/forms");

module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      gridTemplateColumns: {
        "auto-fixed": "auto, 1fr",
      },
    },
  },
  plugins: [scrollbar, forms],
};
