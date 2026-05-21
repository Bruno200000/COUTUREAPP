/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        background: '#ffffff',
        foreground: '#1f2937',
        primary: '#f97316', // Orange
        secondary: '#22c55e', // Vert
        accent: '#ffffff', // Blanc
        muted: '#9ca3af',
      },
    },
  },
  plugins: [],
}
