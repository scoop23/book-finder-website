/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
      colors: {
        carousel: {
          DEFAULT: "var(--library-surface)",          // bg-carousel (dark: #19191f | light: #eee5d5)
          shell: "var(--library-shell)",              // bg-carousel-shell (dark: #191920 | light: #eee5d5)
          card: "var(--library-raised)",              // bg-carousel-card (dark: #24222b | light: #ded2bd)
          "card-active": "var(--library-active)",     // bg-carousel-card-active (dark: #342e25 | light: #efe2c0)
          border: "var(--library-border)",            // border-carousel-border (dark: #39343e | light: #d2c4ae)
          accent: "var(--library-gold)",              // bg/border-carousel-accent (#c9a96e)
          "accent-hover": "var(--library-gold-hover)",// text-carousel-accent-hover (dark: #dbbf87 | light: #785524)
          text: "var(--library-text)",                // text-carousel-text (dark: #e8e4dc | light: #302b27)
          muted: "var(--library-muted)",              // text-carousel-muted (dark: #b0aaa0 | light: #62574b)
        },
        library: {
          bg: "var(--library-bg)",
          shell: "var(--library-shell)",
          surface: "var(--library-surface)",
          raised: "var(--library-raised)",
          active: "var(--library-active)",
          border: "var(--library-border)",
          text: "var(--library-text)",
          muted: "var(--library-muted)",
          gold: "var(--library-gold)",
          "gold-hover": "var(--library-gold-hover)",
          "accent-fg": "var(--library-accent-fg)",
        },
      },
    },
  },
};
