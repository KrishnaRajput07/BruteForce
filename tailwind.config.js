/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // 3-Color Theory Palette
        background: '#050505', // True Black (Netflix)
        primary: '#7c3aed', // Electric Violet (High Energy)
        secondary: '#00ff9d', // Neon Green (Accent/Action)
        surface: '#121212', // Card background
        text: '#ffffff',
        'text-muted': '#a1a1aa',
      },
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
