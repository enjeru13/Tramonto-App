/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#ab6a5f", // Terracota
        "bg-light": "#FCFBF7", // Blanco hueso
        "surface-beige": "#F8F5EF", // Beige claro
        "text-main": "#4A3B33", // Marrón oscuro
        "text-muted": "#8C7E77", // Marrón grisáceo
        "gold-accent": "#C5A059", // Dorado
      },
    },
  },
  plugins: [],
};
