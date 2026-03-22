/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./app/**/*.{js,ts,jsx,tsx}",
        "./components/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#081849",
                secondary: "#213885",
                accent: "#5F3475",
                soft: "#ECDFD2",
                grayish: "#CCCACC",
                highlight: "#893172",
            },
        },
    },
    plugins: [],
};