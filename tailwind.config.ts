import type { Config } from 'tailwindcss'

const config: Config = {
    darkMode: 'class',
    content: [
        './app/**/*.{ts,tsx}',
        './components/**/*.{ts,tsx}',
        './lib/**/*.{ts,tsx}',
        "node_modules/flowbite/**/*.js",   // 👈 Added for Flowbite
    ],
    theme: {
        extend: {
            colors: {
                background: 'var(--background)',
                surface: 'var(--surface)',
                textPrimary: 'var(--text-primary)',
                textSecondary: 'var(--text-secondary)',
                accentCyan: 'var(--accent-cyan)',
            },
            fontFamily: {
                heading: ['var(--font-space-grotesk)'],
                body: ['var(--font-inter)'],
                mono: ['var(--font-jetbrains)'],
            },
            borderRadius: {
                '2xl': '1rem',
                '3xl': '1.25rem',
            },
            boxShadow: {
                soft: '0 8px 30px rgba(0,0,0,0.25)',
                glow: '0 0 0 1px rgba(127,29,255,0.35), 0 0 24px rgba(255,0,128,0.15)',
            },
            backgroundImage: {
                primaryGradient: 'linear-gradient(135deg, #7F1DFF 0%, #FF0080 100%)',
            },
            keyframes: {
                fadeInUp: {
                    '0%': { opacity: '0', transform: 'translateY(8px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
            },
            animation: {
                fadeInUp: 'fadeInUp 500ms ease-out both',
            },
            typography: (themeFn: (path: string) => any) => ({
                DEFAULT: {
                    css: {
                        color: themeFn('colors.textPrimary'),
                        a: { color: themeFn('colors.accentCyan') },
                        h1: { color: themeFn('colors.textPrimary') },
                        h2: { color: themeFn('colors.textPrimary') },
                        h3: { color: themeFn('colors.textPrimary') },
                        strong: { color: themeFn('colors.textPrimary') },
                        blockquote: { color: themeFn('colors.textSecondary') },
                    },
                },
                invert: {
                    css: {
                        color: themeFn('colors.textPrimary'),
                    },
                },
            }),
        },
    },
    plugins: [
        require('@tailwindcss/typography'),
        require('flowbite/plugin'),   // 👈 Added Flowbite plugin
    ],
}
export default config
