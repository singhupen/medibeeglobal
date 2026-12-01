/**
 * Medibeeglobal Theme & Brand Configuration
 * Centralized theme settings for branding, logos, and design tokens.
 */
import { PHONE_NUMBER } from '@/lib/config';

export const themeConfig = {
  brand: {
    name: 'Medibeeglobal',
    fullName: 'Medibeeglobal',
    tagline: 'Our Vision, Your Care.',
    description: "We're building a trusted global healthcare journey platform that connects patients worldwide with leading international hospitals.",
    logo: {
      src: '/logo-transparent.png',
      light: '/logo-transparent.png',
      dark: '/logo-transparent.png',
      alt: 'Medibeeglobal Logo',
      width: 1193,
      height: 400,
      aspectRatio: 2.98, // 1193 : 400
    },
    contact: {
      phone: PHONE_NUMBER,
      phoneDisplay: PHONE_NUMBER,
      phoneTel: `tel:${PHONE_NUMBER}`,
      email: 'care@medibeeglobal.com',
      emailMailto: 'mailto:care@medibeeglobal.com',
      address: '#111, St. 09B, Thmorda Village, Sangkat Kontouk, Khan Kombol, Phnom Penh, Cambodia',
    },
  },
  colors: {
    primary: {
      50: '#edf5fd',
      100: '#d6e9fa',
      200: '#b0d5f5',
      300: '#7ebbee',
      400: '#4b9ee5',
      500: '#1b5fae', // Deep Blue (for "Medi", "global", and globe icon)
      600: '#164e91',
      700: '#133f76',
      800: '#113562',
      900: '#112e52',
      950: '#0b1c36',
    },
    accent: {
      50: '#f4faf0',
      100: '#e5f5dc',
      200: '#cbedbd',
      300: '#a9e092',
      400: '#7ac143', // Lime/Leaf Green (for "bee" and swoosh)
      500: '#68a637',
      600: '#52852a',
      700: '#406723',
      800: '#355320',
      900: '#2d461e',
      950: '#14270c',
    },
    gradientCross: {
      start: '#2fb6a6', // Teal/Cyan (top-left)
      end: '#3a8fce',   // Sky Blue (bottom-right)
      angle: '135deg',
    },
  },
} as const;

export type ThemeConfig = typeof themeConfig;
