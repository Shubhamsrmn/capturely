/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  safelist: [
    {
      pattern:
        /^(bg|text|border)-(background|surface|surfaceElevated|card|border|input|inputBorder|primary|secondary|tertiary|accent|accentMuted|accentForeground|success|warning|danger|focusRing|tabIcon|tabIconActive)$/,
    },
    {
      pattern:
        /^(p|px|py|pt|pr|pb|pl|m|mx|my|mt|mr|mb|ml|gap)-(none|xxs|xs|sm|md|lg|xl|2xl|3xl|4xl)$/,
    },
    {
      pattern: /^rounded-(none|sm|md|lg|xl|2xl|pill)$/,
    },
    {
      pattern: /^shadow-(none|sm|md|lg)$/,
    },
    {
      pattern: /^font-(regular|medium|semibold|bold)$/,
    },
    {
      pattern: /^text-(display|h1|h2|h3|body|bodySmall|caption|button)$/,
    },
  ],
  theme: {
    screens: {
      smallPhone: '0px',
      phone: '360px',
      largePhone: '390px',
      tablet: '768px',
      largeTablet: '1024px',
    },
    extend: {
      colors: {
        background: 'rgb(var(--color-background) / <alpha-value>)',
        surface: 'rgb(var(--color-surface) / <alpha-value>)',
        surfaceElevated: 'rgb(var(--color-surfaceElevated) / <alpha-value>)',
        card: 'rgb(var(--color-card) / <alpha-value>)',
        border: 'rgb(var(--color-border) / <alpha-value>)',
        input: 'rgb(var(--color-input) / <alpha-value>)',
        inputBorder: 'rgb(var(--color-inputBorder) / <alpha-value>)',
        primary: 'rgb(var(--color-primary) / <alpha-value>)',
        secondary: 'rgb(var(--color-secondary) / <alpha-value>)',
        tertiary: 'rgb(var(--color-tertiary) / <alpha-value>)',
        accent: 'rgb(var(--color-accent) / <alpha-value>)',
        accentMuted: 'rgb(var(--color-accentMuted) / <alpha-value>)',
        accentForeground: 'rgb(var(--color-accentForeground) / <alpha-value>)',
        success: 'rgb(var(--color-success) / <alpha-value>)',
        warning: 'rgb(var(--color-warning) / <alpha-value>)',
        danger: 'rgb(var(--color-danger) / <alpha-value>)',
        focusRing: 'rgb(var(--color-focusRing) / <alpha-value>)',
        tabIcon: 'rgb(var(--color-tabIcon) / <alpha-value>)',
        tabIconActive: 'rgb(var(--color-tabIconActive) / <alpha-value>)',
      },
      spacing: {
        none: '0px',
        xxs: '4px',
        xs: '8px',
        sm: '12px',
        md: '16px',
        lg: '20px',
        xl: '24px',
        '2xl': '32px',
        '3xl': '40px',
        '4xl': '48px',
      },
      borderRadius: {
        none: '0px',
        sm: '8px',
        md: '12px',
        lg: '16px',
        xl: '20px',
        '2xl': '24px',
        pill: '9999px',
      },
      fontFamily: {
        regular: ['Inter-Regular'],
        medium: ['Inter-Medium'],
        semibold: ['Inter-SemiBold'],
        bold: ['Inter-Bold'],
      },
      fontSize: {
        display: ['40px', { lineHeight: '48px' }],
        h1: ['32px', { lineHeight: '40px' }],
        h2: ['24px', { lineHeight: '32px' }],
        h3: ['20px', { lineHeight: '28px' }],
        body: ['16px', { lineHeight: '24px' }],
        bodySmall: ['14px', { lineHeight: '20px' }],
        caption: ['12px', { lineHeight: '16px' }],
        button: ['15px', { lineHeight: '20px' }],
      },
      boxShadow: {
        none: '0px 0px 0px rgba(0, 0, 0, 0)',
        sm: '0px 2px 8px rgba(15, 23, 42, 0.08)',
        md: '0px 8px 24px rgba(15, 23, 42, 0.12)',
        lg: '0px 12px 32px rgba(15, 23, 42, 0.16)',
      },
    },
  },
  plugins: [],
};
