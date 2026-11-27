/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        background: '#100D18', card: '#1B1725', elevated: '#272132', primary: '#A77BEA',
        lavender: '#D8B8F5', secondary: '#A9A2B5', border: '#383044',
      },
      fontFamily: {
        body: ['Inter_400Regular'], medium: ['Inter_500Medium'], semibold: ['Inter_600SemiBold'], bold: ['Inter_700Bold'],
        heading: ['SpaceGrotesk_600SemiBold'], display: ['SpaceGrotesk_700Bold'],
      },
    },
  },
  plugins: [],
};
