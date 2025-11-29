/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#FF6B6B', // Playful Red
                secondary: '#4ECDC4', // Playful Teal
                accent: '#FFE66D', // Playful Yellow
            },
            fontFamily: {
                sans: ['Nunito', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
