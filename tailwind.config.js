/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: "#0f172a", // Dark Slate 900
          light: "#f8fafc",   // Slate 50
        },
        primary: {
          light: "#818cf8",   // Indigo 400
          DEFAULT: "#6366f1", // Indigo 500
          dark: "#4f46e5",    // Indigo 600
        },
        accent: {
          DEFAULT: "#10b981", // Emerald 500
        },
        danger: {
          DEFAULT: "#ef4444", // Red 500
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

