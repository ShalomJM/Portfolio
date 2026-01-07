/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    darkMode: 'class',
    theme: {
        container: {
            center: true,
            padding: "2rem",
            screens: {
                "2xl": "1400px",
            },
        },
        extend: {
            colors: {
                background: "var(--background)",
                foreground: "var(--foreground)",
                primary: {
                    DEFAULT: "#8b5cf6", // Electric Purple (Violet-500)
                    foreground: "#ffffff",
                },
                secondary: {
                    DEFAULT: "#ec4899", // Neon Pink (Pink-500)
                    foreground: "#ffffff",
                },
                accent: {
                    DEFAULT: "#06b6d4", // Electric Blue/Cyan (Cyan-500)
                    foreground: "#ffffff",
                },
                muted: {
                    DEFAULT: "#1f2937",
                    foreground: "#9ca3af",
                },
                border: "rgba(255, 255, 255, 0.1)",
            },
            fontFamily: {
                heading: ["var(--font-outfit)", "sans-serif"],
                body: ["var(--font-outfit)", "sans-serif"],
            },
            keyframes: {
                "accordion-down": {
                    from: { height: 0 },
                    to: { height: "var(--radix-accordion-content-height)" },
                },
                "accordion-up": {
                    from: { height: "var(--radix-accordion-content-height)" },
                    to: { height: 0 },
                },
                blob: {
                    "0%": {
                        transform: "translate(0px, 0px) scale(1)",
                    },
                    "33%": {
                        transform: "translate(30px, -50px) scale(1.1)",
                    },
                    "66%": {
                        transform: "translate(-20px, 20px) scale(0.9)",
                    },
                    "100%": {
                        transform: "translate(0px, 0px) scale(1)",
                    },
                },
            },
            animation: {
                "accordion-down": "accordion-down 0.2s ease-out",
                "accordion-up": "accordion-up 0.2s ease-out",
                blob: "blob 7s infinite",
            },
        },
    },
    plugins: [],
}
