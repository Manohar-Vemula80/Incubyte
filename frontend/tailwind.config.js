/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef2ff',
          100: '#e0e7ff',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
          900: '#312e81'
        }
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.94) translateY(10px)' },
          '100%': { opacity: '1', transform: 'scale(1) translateY(0)' }
        },
        backdropFade: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        floatSlow: {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '50%': { transform: 'translate(12px, -16px) scale(1.06)' }
        },
        floatReverse: {
          '0%, 100%': { transform: 'translate(0px, 0px) rotate(0deg)' },
          '50%': { transform: 'translate(-14px, 14px) rotate(-6deg)' }
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' }
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(99, 102, 241, 0.35)' },
          '50%': { boxShadow: '0 0 24px 4px rgba(139, 92, 246, 0.35)' }
        },
        popBounce: {
          '0%': { opacity: '0', transform: 'scale(0.9)' },
          '70%': { opacity: '1', transform: 'scale(1.03)' },
          '100%': { opacity: '1', transform: 'scale(1)' }
        },
        passFloat: {
          '0%, 100%': { transform: 'translateY(0px) rotate(-1.5deg)' },
          '50%': { transform: 'translateY(-10px) rotate(1.5deg)' }
        },
        eqBar: {
          '0%, 100%': { transform: 'scaleY(0.45)', opacity: '0.6' },
          '50%': { transform: 'scaleY(1)', opacity: '1' }
        },
        tilt3d: {
          '0%, 100%': { transform: 'rotateX(5deg) rotateY(-8deg) translateY(0px)' },
          '50%': { transform: 'rotateX(-4deg) rotateY(8deg) translateY(-8px)' }
        },
        spotlightLeft: {
          '0%, 100%': { transform: 'rotate(-18deg) scaleY(1)' },
          '50%': { transform: 'rotate(14deg) scaleY(1.08)' }
        },
        spotlightRight: {
          '0%, 100%': { transform: 'rotate(18deg) scaleY(1)' },
          '50%': { transform: 'rotate(-14deg) scaleY(1.08)' }
        },
        bounce3d: {
          '0%, 100%': { transform: 'translateY(0px) scale(1)' },
          '50%': { transform: 'translateY(-10px) scale(1.08)' }
        },
        particleRise: {
          '0%': { transform: 'translateY(24px) scale(0.5)', opacity: '0' },
          '35%': { opacity: '0.95' },
          '100%': { transform: 'translateY(-48px) scale(1.15)', opacity: '0' }
        },
        ringExpand: {
          '0%': { transform: 'scale(0.65)', opacity: '0.85' },
          '100%': { transform: 'scale(1.65)', opacity: '0' }
        }
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) both',
        'scale-in': 'scaleIn 0.28s cubic-bezier(0.16, 1, 0.3, 1) both',
        'backdrop-fade': 'backdropFade 0.2s ease-out both',
        'float-slow': 'floatSlow 7s ease-in-out infinite',
        'float-reverse': 'floatReverse 9s ease-in-out infinite',
        'gradient-shift': 'gradientShift 8s ease infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
        'pop-bounce': 'popBounce 0.35s cubic-bezier(0.16, 1, 0.3, 1) both',
        'pass-float': 'passFloat 5s ease-in-out infinite',
        'eq-bar': 'eqBar 1.2s ease-in-out infinite',
        'tilt-3d': 'tilt3d 6s ease-in-out infinite',
        'spotlight-left': 'spotlightLeft 4.5s ease-in-out infinite',
        'spotlight-right': 'spotlightRight 4.5s ease-in-out infinite',
        'bounce-3d': 'bounce3d 2.4s ease-in-out infinite',
        'particle-rise': 'particleRise 3s ease-out infinite',
        'ring-expand': 'ringExpand 2.2s ease-out infinite'
      }
    }
  },
  plugins: []
};
