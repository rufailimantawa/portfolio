/** @type {import('tailwindcss').Config} */
export default {
	darkMode: ["class"],
	content: [
		"./src/**/*.astro"
	],
	plugins: [require("@tailwindcss/typography")],
}