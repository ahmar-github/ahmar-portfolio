/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#040a17",
          900: "#071226",
          850: "#091830",
          800: "#0c1f3d",
          700: "#112b52",
        },
      },
    },
  },
  plugins: [],
};
