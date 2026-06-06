/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          DEFAULT: "#050816",
          card: "#0B1020",
          border: "rgba(255, 255, 255, 0.08)",
          textPrimary: "#FFFFFF",
          textSecondary: "#B4B4B4",
        },
        brand: {
          cyan: "#00F5FF",
          purple: "#8B5CF6",
          blue: "#3B82F6",
        }
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Space Grotesk", "sans-serif"],
      },
      animation: {
        'pulse-glow': 'pulseGlow 2s infinite ease-in-out',
        'float': 'float 6s infinite ease-in-out',
        'float-slow': 'float 8s infinite ease-in-out',
        'aurora': 'aurora 20s infinite linear',
        'border-flow': 'borderFlow 4s infinite linear',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { transform: 'scale(1)', opacity: 0.5, filter: 'drop-shadow(0 0 15px rgba(0, 245, 255, 0.6))' },
          '50%': { transform: 'scale(1.05)', opacity: 0.8, filter: 'drop-shadow(0 0 25px rgba(139, 92, 246, 0.8))' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        aurora: {
          '0%': { transform: 'rotate(0deg) scale(1)' },
          '50%': { transform: 'rotate(180deg) scale(1.2)' },
          '100%': { transform: 'rotate(360deg) scale(1)' },
        },
        borderFlow: {
          '0%': { 'background-position': '0% 50%' },
          '50%': { 'background-position': '100% 50%' },
          '100%': { 'background-position': '0% 50%' },
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      boxShadow: {
        'neon-cyan': '0 0 15px rgba(0, 245, 255, 0.4)',
        'neon-purple': '0 0 15px rgba(139, 92, 246, 0.4)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      }
    },
  },
  plugins: [],
}
