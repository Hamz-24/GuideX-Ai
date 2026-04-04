/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#F4F4F0', // Plaster Off-White
        card: '#FFFFFF',       // Pure White panels
        border: '#09090B',     // Jet Black borders
        primary: '#FF3B00',    // International Orange
        primaryHover: '#E03400',
        accent: '#2563EB',     // Royal Blue
        text: '#09090B',       // Jet Black text
        textMuted: '#52525B',  // Slate dim text
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['Space Grotesk', 'Courier New', 'monospace'],
        display: ['Space Grotesk', 'sans-serif'], // For rigid editorial headings
      },
      boxShadow: {
        'brutal': '4px 4px 0px #09090B',
        'brutal-lg': '8px 8px 0px #09090B',
        'brutal-active': '2px 2px 0px #09090B',
      }
    },
  },
  plugins: [],
}
