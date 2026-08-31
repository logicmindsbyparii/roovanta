/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/aceternity-ui/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    screens: {
      'xs': '480px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        // Primary Brand Colors
        brand: {
          teal: '#1F4E63',      // Main brand color - trust, engineering, stability
          orange: '#E0652F',     // Accent color - energy, innovation
          navy: '#163E52',       // Darker tone for contrast
          'hover-blue': '#2A6F8F', // Hover state
          'soft-orange': '#F07A45', // Softer orange variant
        },
        
        // Supporting Colors
        gray: {
          50: '#F4F4F4',         // Light gray background
          100: '#F0F0F0',
          200: '#E5E5E5',
          300: '#D9E1E5',        // Border gray
          400: '#B0BEC5',
          500: '#6B7C85',        // Tagline text tone
          600: '#546E7A',
          700: '#455A64',
          800: '#37474F',
          900: '#263238',
        },
        
        // Keep existing colors for compatibility
        primary: {
          50: '#E8F0F4',
          100: '#D1E1E9',
          200: '#A3C3D3',
          300: '#75A5BD',
          400: '#4787A7',
          500: '#1F4E63',
          600: '#193E4F',
          700: '#132F3B',
          800: '#0C1F28',
          900: '#061014',
          DEFAULT: '#1F4E63',
        },
        
        secondary: {
          50: '#FDF0EA',
          100: '#FBE1D5',
          200: '#F7C3AB',
          300: '#F3A581',
          400: '#EF8757',
          500: '#E0652F',
          600: '#B35126',
          700: '#863D1C',
          800: '#5A2813',
          900: '#2D1409',
          DEFAULT: '#E0652F',
        },
      },
      
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Clash Display', 'Inter', 'sans-serif'],
      },
      
      animation: {
        'gradient': 'gradient 8s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shine': 'shine 3s ease-in-out infinite',
        'wiggle': 'wiggle 2s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite',
        'slide-up': 'slideUp 0.5s ease-out',
        'fade-in': 'fadeIn 0.5s ease-out',
      },
      
      keyframes: {
        gradient: {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': 'left center',
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'right center',
          },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        shine: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        glow: {
          '0%, 100%': { opacity: '0.5', boxShadow: '0 0 20px rgba(224,101,47,0.3)' },
          '50%': { opacity: '1', boxShadow: '0 0 40px rgba(224,101,47,0.6)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'hero-pattern': 'linear-gradient(135deg, #1F4E63 0%, #E0652F 100%)',
      },
      
      boxShadow: {
        'glow': '0 0 30px rgba(224,101,47,0.3)',
        'glow-lg': '0 0 50px rgba(224,101,47,0.4)',
        'card': '0 4px 20px rgba(13,43,62,0.04)',
        'card-hover': '0 30px 40px -15px rgba(13,43,62,0.1)',
        'button': '0 4px 15px rgba(0,0,0,0.1)',
      },
      
      transitionDuration: {
        '2000': '2000ms',
        '3000': '3000ms',
      },
      
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      
      zIndex: {
        '60': '60',
        '70': '70',
        '80': '80',
        '90': '90',
        '100': '100',
      },
    },
  },
  plugins: [],
}