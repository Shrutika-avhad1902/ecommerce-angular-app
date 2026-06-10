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
          medium:  '#2a7cc7',  // eyebrow on light gradient bg
        },
        title:   '#252B42',    // heading / dark text
        muted:   '#737373',    // secondary / body text
        surface: {
          DEFAULT:   '#FAFAFA',
          dark:      '#23262F',  // announcement bar
          secondary: '#F6F6F6',  // mobile navbar / subtle panel background
        },
        success: {
          DEFAULT: '#2DC071',  // success green
          dark:    '#27ac65',  // success hover
        },
        danger:  '#E74040',
        warning: '#F0A500',
        // Border / divider / input outline colours
        border: {
          DEFAULT: '#E8E8E8',  // default input border
          light:   '#EDEDED',  // subtle dividers
          input:   '#E6E6E6',  // input field border
          card:    '#DEDEDE',  // card / badge border
          check:   '#DCDCDC',  // checkbox/radio unchecked border
          thumb:   '#D0D0D0',  // switch thumb off-state border
        },
        // Form control fill states
        form: {
          bg:       '#F9F9F9',  // input/select/textarea background
          disabled: '#DADADA',  // disabled checkbox/radio fill
          thumb:    '#EBEBEB',  // switch thumb fill (off state)
        },
        light:  '#BDBDBD',    // disabled / placeholder text
        // Hero slide background palette
        slide: {
          red:            '#c0392b',
          navy:           '#1a1a2e',
          beige:          '#f5f0eb',
          green:          '#1e7e34',
          slate:          '#2c3e50',
          purple:         '#7b2d8b',
          rose:           '#c06c84',
          violet:         '#9370DB',  // accent dot on gradient card
          'mint-from':    '#96e9fb',  // slide 2 gradient start
          'mint-to':      '#abecd6',  // slide 2 gradient end
          'gradient-from':'#0D1532',  // slide 8 dark navy
          'gradient-via': '#1A2E68',  // slide 8 mid navy
          'gradient-to':  '#2B4D96',  // slide 8 medium blue
        },
      },

      // ── Font Families ──────────────────────────────────────────────
      fontFamily: {
        sans:       ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        montserrat: ['Montserrat', 'sans-serif'],
      },

      // ── Font Sizes ─────────────────────────────────────────────────
      fontSize: {
        'display':    ['3.625rem',  { lineHeight: '5rem',   letterSpacing: '0.2px', fontWeight: '700' }],  // 58px / 80px
        'heading-xl': ['2.5rem',    { lineHeight: '3.125rem', letterSpacing: '0.2px', fontWeight: '700' }], // 40px / 50px
        'heading-lg': ['1.5rem',    { lineHeight: '2rem',   letterSpacing: '0.1px', fontWeight: '700' }],  // 24px / 32px
        'heading-md': ['1.25rem',   { lineHeight: '1.875rem',letterSpacing: '0.2px', fontWeight: '400' }], // 20px / 30px
        'heading-sm': ['1rem',      { lineHeight: '1.5rem', letterSpacing: '0.1px', fontWeight: '700' }],  // 16px / 24px
        'heading-xs': ['0.875rem',  { lineHeight: '1.5rem', letterSpacing: '0.2px', fontWeight: '700' }],  // 14px / 24px
        'btn':        ['0.875rem',  { lineHeight: '1.375rem',letterSpacing: '0.2px', fontWeight: '700' }], // 14px / 22px
        'body':       ['0.875rem',  { lineHeight: '1.25rem',letterSpacing: '0.2px', fontWeight: '400' }],  // 14px / 20px
        'link':       ['0.875rem',  { lineHeight: '1.5rem', letterSpacing: '0.2px', fontWeight: '700' }],  // 14px / 24px
        'display-xl': ['5.625rem',  { lineHeight: '5.625rem',letterSpacing: '0.2px', fontWeight: '700' }], // 90px / 90px
        'mobile-nav': ['1.875rem',  { lineHeight: '2.8125rem',letterSpacing: '0.2px', fontWeight: '400' }],// 30px / 45px — mobile menu items
        'small':      ['0.75rem',   { lineHeight: '1rem',   letterSpacing: '0.2px', fontWeight: '400' }],  // 12px / 16px
        '3xs':        ['0.5625rem', { lineHeight: '0.75rem' }],  //  9px — cart badge
        '2xs':        ['0.6875rem', { lineHeight: '1rem'    }],  // 11px — announcement bar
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

      // ── Box Shadows ────────────────────────────────────────────────
      boxShadow: {
        'card-lift': '0 -13px 19px rgba(0,0,0,0.07)',  // feature-cards bar rising from hero bottom
      },
    },
  },
  plugins: [],
}

