/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          primary: {
            50: '#eff6ff',
            500: '#3b82f6',
            600: '#2563eb',
            700: '#1d4ed8',
            900: '#1e3a8a',
          }
        },
        animation: {
          'fade-in': 'fadeIn 0.5s ease-in-out',
          'slide-up': 'slideUp 0.3s ease-out',
        },
        keyframes: {
          fadeIn: {
            '0%': { opacity: '0' },
            '100%': { opacity: '1' },
          },
          slideUp: {
            '0%': { transform: 'translateY(10px)', opacity: '0' },
            '100%': { transform: 'translateY(0)', opacity: '1' },
          }
        }
      },
    },
    plugins: [],
    safelist: [
      'bg-purple-50',
      'bg-purple-100',
      'text-purple-600',
      'text-purple-900',
      'border-purple-200',
      'bg-blue-50',
      'bg-blue-100',
      'text-blue-600',
      'text-blue-900',
      'border-blue-200',
      'bg-green-50',
      'bg-green-100',
      'text-green-600',
      'text-green-900',
      'border-green-200',
      'bg-orange-50',
      'bg-orange-100',
      'text-orange-600',
      'text-orange-900',
      'border-orange-200',
      'bg-red-50',
      'bg-red-100',
      'text-red-600',
      'text-red-900',
      'border-red-200',
      'from-purple-500',
      'to-blue-500',
      'from-blue-500',
      'to-green-500',
      'from-green-500',
      'to-blue-500',
      'from-orange-500',
      'to-red-500',
      'from-red-500',
      'to-pink-500'
    ]
  }