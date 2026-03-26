import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        cormorant: ['Cormorant Garamond', 'serif'],
        jost: ['Jost', 'sans-serif'],
      },
      colors: {
        'maradi-green': '#1B3D2F',
        'maradi-green-light': '#2A5A45',
        'maradi-green-muted': '#3D7A63',
        'maradi-cream': '#F5F0E8',
        'maradi-cream-dark': '#E8E0D0',
        'maradi-ivory': '#FDFBF7',
        'maradi-gold': '#B8976A',
        'maradi-gold-light': '#D4B88C',
        'maradi-charcoal': '#2C2C2C',
        'maradi-warm-gray': '#8A7E72',
        'maradi-blush': '#F2E8DE',
        'maradi-sage': '#A8B5A0',
      },
      borderRadius: {
        DEFAULT: '0px',
      },
      keyframes: {
        "fade-in": {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in-left": {
          from: { opacity: "0", transform: "translateX(-30px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        "fade-in-right": {
          from: { opacity: "0", transform: "translateX(30px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.6s ease-out forwards",
        "fade-in-left": "fade-in-left 0.6s ease-out forwards",
        "fade-in-right": "fade-in-right 0.6s ease-out forwards",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
