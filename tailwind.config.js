// /** @type {import('tailwindcss').Config} */
// export default {
//   content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
//   theme: {
//     extend: {
//       colors: {
//         primary: "#b30000",      // red
//         secondary: "#4a4a4a",    // grey
//         accent: "#d4aa00",       // mustard yellow
//       },
//       fontFamily: {
//         professional: ['Roboto', 'sans-serif'],
//       },
//     },
//   },
//   plugins: [],
// };

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#b30000',
        secondary: '#4a4a4a',
        accent: '#d4aa00',
      },
      fontFamily: {
        professional: ['Roboto', 'sans-serif'],
        sans: ['Roboto', 'sans-serif'], // fix font-sans too
      },
    },
  },
  plugins: [],
};
