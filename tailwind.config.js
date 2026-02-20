/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './index.html',
        './src/**/*.{js,jsx,ts,tsx}',
    ],
    darkMode: 'class',
    theme: {
        extend: {
            fontFamily: {
                nunito: ['Nunito', 'sans-serif'],
            },
            colors: {
                brand: {
                    50: '#fdf4ff',
                    100: '#fae8ff',
                    200: '#f5d0fe',
                    300: '#f0abfc',
                    400: '#e879f9',
                    500: '#d946ef',
                    600: '#c026d3',
                    700: '#a21caf',
                    800: '#86198f',
                    900: '#701a75',
                },
                pastel: {
                    pink: '#FFB3C6',
                    'pink-d': '#FF6B9D',
                    lavender: '#C9B8FF',
                    'lav-d': '#8A6FF0',
                    mint: '#B5EAD7',
                    'mint-d': '#3DBE8A',
                    yellow: '#FFEAA7',
                    'yellow-d': '#FDCB6E',
                    sky: '#B8E4FF',
                    'sky-d': '#4DAFD4',
                    peach: '#FFDAB9',
                    lilac: '#DDA0DD',
                },
            },
            borderRadius: {
                '4xl': '2rem',
                '5xl': '2.5rem',
            },
            animation: {
                'float': 'float 3s ease-in-out infinite',
                'float-slow': 'float 5s ease-in-out infinite',
                'bounce-slow': 'bounce 2s infinite',
                'pulse-soft': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'slide-in': 'slideIn 0.3s ease-out',
                'fade-in': 'fadeIn 0.4s ease-out',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-12px)' },
                },
                slideIn: {
                    '0%': { transform: 'translateX(-100%)' },
                    '100%': { transform: 'translateX(0)' },
                },
                fadeIn: {
                    '0%': { opacity: '0', transform: 'translateY(8px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
            },
            boxShadow: {
                'card': '0 4px 24px rgba(138,111,240,0.12)',
                'card-lg': '0 8px 40px rgba(138,111,240,0.2)',
                'glow': '0 0 20px rgba(217,70,239,0.35)',
                'glow-sm': '0 0 10px rgba(217,70,239,0.2)',
            },
            backgroundImage: {
                'hero-gradient': 'linear-gradient(135deg, #fdf4ff 0%, #fce7fe 30%, #fce7ff 60%, #f0f9ff 100%)',
                'hero-dark': 'linear-gradient(135deg, #1a0a2e 0%, #16082b 50%, #0d1a35 100%)',
                'btn-gradient': 'linear-gradient(135deg, #8A6FF0, #FF6B9D)',
                'btn-green': 'linear-gradient(135deg, #3DBE8A, #4DAFD4)',
                'sidebar-active': 'linear-gradient(135deg, #f3e8ff, #fce7fe)',
            },
        },
    },
    plugins: [],
}
