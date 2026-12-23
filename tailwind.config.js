/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'gallery-bg': '#21170F',
        'dark-wood': '#1A100A',
        'mahogany': '#432619',
        'walnut': '#65432B',
        'brass': '#B18B4F',
        'brass-light': '#D4A65C',
        'brass-dark': '#856532',
        'parchment': '#EAD8B3',
        'parchment-dark': '#D8C094',
        'ivory': '#F6ECD4',
        'olive': '#5C6144',
        'olive-dark': '#434730',
        'ink': '#392718',
        'ink-muted': '#5E442F',
      },
      fontFamily: {
        display: ['"Cinzel"', 'Georgia', 'serif'],
        heading: ['"Playfair Display"', 'Georgia', 'serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['"Lora"', 'Georgia', 'serif'],
      },
      boxShadow: {
        cabinet:
          'inset 0 2px 18px rgba(0, 0, 0, 0.82), 0 18px 36px rgba(10, 6, 3, 0.72), 0 4px 10px rgba(0, 0, 0, 0.5)',
        'cabinet-hover':
          'inset 0 2px 18px rgba(0, 0, 0, 0.72), 0 26px 48px rgba(8, 4, 2, 0.88), 0 0 26px rgba(212, 166, 92, 0.24)',
        'brass-glow':
          '0 0 22px rgba(212, 166, 92, 0.34), 0 10px 28px rgba(10, 6, 3, 0.65)',
        parchment:
          '0 6px 24px rgba(20, 12, 7, 0.3), inset 0 0 36px rgba(101, 67, 43, 0.14)',
        frame:
          '0 18px 46px rgba(10, 5, 2, 0.78), inset 0 0 0 1px rgba(177, 139, 79, 0.5)',
      },
    },
  },
  plugins: [],
};
