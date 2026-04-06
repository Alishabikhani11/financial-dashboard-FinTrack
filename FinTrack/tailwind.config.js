/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class", // ✅ IMPORTANT
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      theme: {
  extend: {
    colors: {
      primary: '#3b82f6',
      secondary: '#10b981',
      dark: '#020617',
      mid: '#0f172a',
    }
  }
}
    },
  },
  plugins: [],
};