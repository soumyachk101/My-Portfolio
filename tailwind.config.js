/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './index.html',
        './src/**/*.{js,ts,jsx,tsx}',
    ],
    theme: {
        extend: {
            colors: {
                primary: '#0a0a0a',
                secondary: '#1a1a1a',
                accent: {
                    cyan: '#00d4ff',
                    amber: '#ffb800',
                },
                text: {
                    primary: '#ffffff',
                    secondary: '#b0b0b0'
                }
            },
            fontFamily: {
                display: ['"Cabinet Grotesk"', 'sans-serif'],
                body: ['"Inter"', 'sans-serif'],
                code: ['"JetBrains Mono"', 'monospace'],
            },
            animation: {
                'glitch': 'glitch 1s linear infinite',
                'spin-slow': 'spin 12s linear infinite',
            },
            keyframes: {
                glitch: {
                    '2%, 64%': { transform: 'translate(2px,0) skew(0deg)' },
                    '4%, 60%': { transform: 'translate(-2px,0) skew(0deg)' },
                    '62%': { transform: 'translate(0,0) skew(5deg)' },
                },
            },
        },
    },
    plugins: [],
}
