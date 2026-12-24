// The facts about your business: name, contact, links, the look. Words shown on the page live in ./copy.ts.
// Optional things left empty ('') are simply not shown.

export type Theme = 'paper' | 'ink' | 'clay';

export const site = {
  name: 'Marlow',
  // Your live address, used for Google and link previews. Also set it in astro.config.mjs.
  url: 'https://marlow.nesdesign.co',
  // Your own logo: put an SVG in public/ and set its path, e.g. '/brand/logo.svg'. Empty = the wordmark below.
  logo: '',
  // The wordmark shown in the header when there is no logo file
  wordmark: 'Marlow',
  // Shown when your link is shared (1200 x 630, in public/)
  ogImage: '/og.jpg',

  // Colour preset: paper (Paper), ink (Ink), clay (Clay)
  theme: 'paper' as Theme,

  city: 'Lisbon',
  country: 'PT',
  // Where you work, for Google
  areaServed: 'Worldwide',
  email: 'hello@inesmarlow.example',
  // Where the header button goes: a booking link, or /contact
  bookingUrl: '/contact',

  // Social links. Icons come from Simple Icons (slug, e.g. 'instagram') and follow the theme colour.
  social: [
    {
      label: 'Dribbble',
      icon: 'dribbble',
      href: 'https://dribbble.com/'
    },
    {
      label: 'Behance',
      icon: 'behance',
      href: 'https://behance.net/'
    },
    {
      label: 'Instagram',
      icon: 'instagram',
      href: 'https://instagram.com/'
    }
  ],

  // Contact form (Web3Forms, free): get a key at web3forms.com and paste it here. Empty = demo mode.
  form: { accessKey: '' },

  // Optional analytics. Plausible is cookieless; Google Analytics loads only after the visitor accepts.
  analytics: { plausibleDomain: '', ga4: '' },
};
