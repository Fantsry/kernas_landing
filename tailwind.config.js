module.exports = {
  content: [
    "./pages/*.{html,js}",
    "./index.html",
    "./*.html",
    "./js/**/*.js"
  ],
  theme: {
    extend: {
      colors: {
        // Primary Colors
        primary: "#A30000", // red-900 - Brand anchor + CTA power
        "primary-hover": "#D40000", // red-700 - Hover states
        "primary-light": "#FF6B6B", // red-400 - Success indicators
        
        // Background Colors
        background: "#FFFFFF", // white - Clean canvas
        surface: "#F8F9FA", // gray-50 - Subtle section separation
        
        // Text Colors
        "text-primary": "#333333", // gray-800 - High contrast
        "text-secondary": "#666666", // gray-600 - Supporting information
        
        // Semantic Colors
        success: "#28A745", // green-600 - Form validation
        warning: "#FFC107", // yellow-500 - Urgency elements
        error: "#DC3545", // red-600 - Error states
        
        // Border Colors
        "gray-200": "#E5E7EB", // gray-200 - Form field definition
      },
      fontFamily: {
        jakarta: ['"Plus Jakarta Sans"', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      fontSize: {
        'hero': ['3rem', { lineHeight: '1.2', fontWeight: '800' }],
        'h2': ['2.25rem', { lineHeight: '1.2', fontWeight: '700' }],
        'h3': ['1.875rem', { lineHeight: '1.2', fontWeight: '700' }],
        'h4': ['1.5rem', { lineHeight: '1.2', fontWeight: '600' }],
        'h5': ['1.25rem', { lineHeight: '1.2', fontWeight: '600' }],
        'h6': ['1rem', { lineHeight: '1.2', fontWeight: '600' }],
      },
      boxShadow: {
        'cta': '0 4px 12px rgba(163, 0, 0, 0.15)',
        'cta-hover': '0 6px 16px rgba(163, 0, 0, 0.2)',
        'card': '0 2px 8px rgba(0, 0, 0, 0.1)',
        'card-hover': '0 4px 16px rgba(0, 0, 0, 0.15)',
      },
      transitionDuration: {
        'default': '250ms',
      },
      transitionTimingFunction: {
        'default': 'ease-out',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
      },
      maxWidth: {
        '8xl': '88rem',
        '9xl': '96rem',
      },
      animation: {
        'fade-in': 'fadeIn 250ms ease-out',
        'slide-up': 'slideUp 500ms ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}