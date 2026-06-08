/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{html,ts,scss}',
    './.storybook/**/*.{ts,html}',
  ],
  theme: {
    extend: {

      // ── Color Palette ──────────────────────────────────────────────
      colors: {
        primary: {
          DEFAULT: '#23A6F0',  // brand blue
          dark:    '#1a8fd1',  // hover
          darker:  '#1680bc',  // active / pressed
        },
        title:   '#252B42',    // heading / dark text
        muted:   '#737373',    // secondary / body text
        surface: {
          DEFAULT: '#FAFAFA',
          dark:    '#23262F',  // announcement bar
        },
        success: '#2DC071',
        danger:  '#E74040',
        warning: '#F0A500',
        // Hero slide background palette
        slide: {
          red:         '#c0392b',
          navy:        '#1a1a2e',
          beige:       '#f5f0eb',
          green:       '#1e7e34',
          slate:       '#2c3e50',
          purple:      '#7b2d8b',
          rose:        '#c06c84',
          'mint-from': '#e0f7f4',
          'mint-to':   '#b2ebf2',
        },
      },

      // ── Font Families ──────────────────────────────────────────────
      fontFamily: {
        sans:       ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        montserrat: ['Montserrat', 'sans-serif'],
      },

      // ── Font Sizes ─────────────────────────────────────────────────
      // Tailwind defaults kept; these fill gaps below 'xs' (12px)
      fontSize: {
        '3xs': ['0.5625rem', { lineHeight: '0.75rem' }],  //  9px  — cart badge
        '2xs': ['0.6875rem', { lineHeight: '1rem'    }],  // 11px  — announcement bar
      },

      // ── Letter Spacing ─────────────────────────────────────────────
      letterSpacing: {
        button:  '0.2px',  // button label
        eyebrow: '0.3em',  // section eyebrow / label text
      },

      // ── Line Heights ───────────────────────────────────────────────
      lineHeight: {
        'btn-sm': '22px',  // matches button sm text
        'btn-md': '26px',  // matches button md text
        'btn-lg': '30px',  // matches button lg text
      },

      // ── Animations ─────────────────────────────────────────────────
      keyframes: {
        'slide-progress': {
          from: { width: '0%'  },
          to:   { width: '100%' },
        },
        'fade-down': {
          from: { opacity: '0', transform: 'translateY(-4px)' },
          to:   { opacity: '1', transform: 'translateY(0)'    },
        },
      },
      animation: {
        'slide-progress': 'slide-progress linear forwards',
        'fade-down':      'fade-down 0.15s ease',
      },
    },
  },
  plugins: [],
}

