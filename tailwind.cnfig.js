/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./dist"], // tells Tailwind where to look for classes
  theme: {
    extend: {
      colors: {
        brand: "#1da1f2",
      },
    },
  },
  plugins: [],
};
