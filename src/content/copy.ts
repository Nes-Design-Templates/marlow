// Every word shown on the site, in one place. Facts (email, links, theme) live in ./site.ts.
// In titles, ==words between equals signs== are set in the accent colour and *words between asterisks* in the muted tone.

export const t = {
  meta: {
    home: { title: 'Ines Marlow | Brand and product designer in Lisbon', description: 'Ines Marlow is an independent brand and product designer in Lisbon, making identities, packaging and interfaces for small companies worldwide.' },
    work: { title: 'Work | Ines Marlow', description: 'Identities, packaging and interfaces for Lumen, Orto, Tessa and Kiln.' },
    about: { title: 'About | Ines Marlow', description: 'An independent designer in Lisbon. Eight years at a branding agency, now four projects a year, start to finish.' },
    contact: { title: 'Contact | Ines Marlow', description: 'Start a brand, packaging or product design project with Ines Marlow. Replies within one working day.' },
    privacy: { title: 'Privacy | Ines Marlow', description: 'How this website handles your personal information.' },
    notFound: { title: 'Page not found | Ines Marlow', description: 'This page does not exist.' },
  },

  nav: {
    skip: 'Skip to content',
    links: [
      { label: 'Work', href: '/work' },
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '/contact' },
    ],
    cta: 'Start a project',
    menu: 'Menu',
    close: 'Close menu',
  },

  hero: {
    eyebrow: 'Independent designer in Lisbon',
    title: ['Brands and products', 'people *keep.*'],
    text: 'I am Ines Marlow. I design identities, packaging and interfaces for small companies, from the first mark to the last file.',
    button: 'Start a project',
    button2: 'See the work',
    href2: '/work',
    note: 'Two spots open for spring',
  },

  work: {
    title: 'Selected *work*',
    text: 'Four recent projects, from a first mark to shelves and screens.',
    view: 'View case',
    all: 'All work',
    // The work page
    page: { title: ['Four projects,', '*start to finish.*'], text: 'Each one began with a first call and ended with files the client still uses.' },
    // Words on every case page
    caseLabels: { client: 'Client', year: 'Year', role: 'My part', time: 'Timeline', brief: 'The brief', idea: 'The idea', made: 'What I made', result: 'Since launch', next: 'Next project', back: 'All work', palette: 'Palette', type: 'Type' },
    // Each project: a card on the home page and on /work, and a case page at /work/<slug>.
    // cover and second: pictures in src/assets/work (file names without .webp).
    items: [
      {
        slug: 'lumen', name: 'Lumen', kind: 'Lighting brand', year: '2026', time: '10 weeks', role: 'Identity, packaging, launch site',
        cover: 'lumen-1', coverAlt: 'Matte cobalt and cream boxes stacked on grey paper', second: 'lumen-2', secondAlt: 'Business cards and a folded leaflet with an embossed circle mark',
        line: 'A lamp maker’s first brand: a mark you can feel through the box.',
        brief: 'Lumen had a lamp, a factory in Porto and a launch date in spring. No name on the box, no shelf presence and no website.',
        idea: 'A lamp is a circle of light on a wall. The mark is that circle, cut in half by the switch line, embossed so it reads in the dark of a shop.',
        made: 'The mark and wordmark, a cobalt-and-cream palette, five box sizes with one dieline, business cards and a two-page launch site.',
        result: 'The first run of boxes sold out before the lamps did. Two design shops in Lisbon now stock Lumen on the strength of the packaging.',
        palette: ['#2f4bff', '#e9e6df', '#141414'], typeface: 'Bricolage Grotesque',
        quote: 'The boxes sold out before the lamps did.', by: 'Jonas Berg', byRole: 'Founder, Lumen',
      },
      {
        slug: 'orto', name: 'Orto', kind: 'Grocer identity', year: '2025', time: '8 weeks', role: 'Identity, labels, bags',
        cover: 'orto-1', coverAlt: 'Glass jars of preserves with cream labels and green caps', second: 'orto-2', secondAlt: 'A tote and a paper bag with a simple leaf mark on pale stone',
        line: 'A neighbourhood grocer with one leaf and a lot of jars.',
        brief: 'Orto sells vegetables from three farms and makes its own preserves. The shop had a hand-painted sign and no labels.',
        idea: 'Everything in the shop grows from a stem. One leaf, drawn heavy enough to hold on a jar lid and a cotton bag.',
        made: 'The leaf mark, a label system for forty preserves, the tote and paper bags, a price-card kit the staff fill in by hand.',
        result: 'Preserves went from a side shelf to a third of the shop’s sales. Customers bring the totes back every week.',
        palette: ['#1f4a3a', '#efe9dc', '#b04a2c'], typeface: 'Geist',
        quote: 'Ines found the idea in our first call and never let go of it.', by: 'Rita Sousa', byRole: 'Founder, Orto',
      },
      {
        slug: 'tessa', name: 'Tessa', kind: 'Fintech app', year: '2025', time: '12 weeks', role: 'Product design, design system',
        cover: 'tessa-1', coverAlt: 'A laptop and phone showing an app in bold colour blocks', second: 'tessa-2', secondAlt: 'Printed interface sketches and colour swatches pinned to a corkboard',
        line: 'A money app for freelancers that shows one number first.',
        brief: 'Tessa helps freelancers set tax money aside. Their first app showed eleven numbers on the home screen and people opened it once.',
        idea: 'Show the one number a freelancer asks every morning: what is actually mine to spend.',
        made: 'A home screen built around that number, the move-money flow, a small design system of 40 components and the app store screens.',
        result: 'People now open the app four times a week instead of once a month. The team ships new screens from the system without me.',
        palette: ['#123a4a', '#d9d4ef', '#f4f2ee'], typeface: 'Geist',
        quote: 'Every file was where she said it would be.', by: 'Maya Chen', byRole: 'Head of product, Tessa',
      },
      {
        slug: 'kiln', name: 'Kiln', kind: 'Ceramics studio', year: '2024', time: '6 weeks', role: 'Identity, stamp, signage',
        cover: 'kiln-1', coverAlt: 'Terracotta-glazed cups and a bowl with a stamped mark', second: 'kiln-2', secondAlt: 'A small brass sign with an arch mark on a limewashed wall',
        line: 'A ceramics studio whose mark is pressed into every cup.',
        brief: 'Kiln makes cups and bowls by hand in Alfama. Their work was sold by other shops under other names.',
        idea: 'An arch: the kiln door, small enough to press into wet clay with a brass stamp.',
        made: 'The arch mark, a brass stamp for the clay, a door sign, labels and a simple shop page.',
        result: 'Every piece now carries the stamp, and three shops sell Kiln under its own name.',
        palette: ['#b8643a', '#e8dccf', '#2a1d16'], typeface: 'Bricolage Grotesque',
        quote: 'People turn the cup over to find the arch.', by: 'Nuno Alves', byRole: 'Potter, Kiln',
      },
    ],
  },

  services: {
    title: 'What I *do*',
    // Three kinds of project, with what you get and how long it usually takes.
    items: [
      { name: 'Brand identity', text: 'A mark, a palette and type that work on a box, a sign and a phone.', gets: ['Mark and wordmark', 'Colour and type', 'Guidelines you can use'], time: '6 to 10 weeks' },
      { name: 'Packaging', text: 'Boxes, labels and bags that hold up on a shelf and in a hand.', gets: ['Dielines', 'Label systems', 'Printer proofs'], time: '4 to 8 weeks' },
      { name: 'Product design', text: 'Screens and a small design system your team can keep building on.', gets: ['Key flows', 'Component library', 'App store screens'], time: '8 to 12 weeks' },
    ],
  },

  board: {
    title: 'Inside a *working file*',
    text: 'This is how a project looks halfway: type, colour, marks and notes on one board. Drag it around.',
  },

  note: {
    title: 'A note from Ines',
    paras: [
      'I spent eight years at a large branding agency, where most of the work was passed from hand to hand until nobody quite owned it. Now I take four projects a season and see each one through myself, from the first sketch to the last file.',
      'You work with me directly. We agree the price and the date in the first week, and every file is yours to keep and change.',
    ],
    now: 'Right now',
    nowItems: [
      { k: 'Working on', v: 'A bakery identity in Porto' },
      { k: 'Next opening', v: 'April 2026' },
      { k: 'Local time', v: '' },
    ],
  },

  words: {
    title: 'Kind *words*',
  },

  faq: {
    title: 'Before we *start*',
    items: [
      { q: 'What does a project cost?', a: 'Identities start at $9,000 and product work at $12,000. You get one fixed price after the first call.' },
      { q: 'How long does it take?', a: 'Six to twelve weeks, depending on the project. The date is agreed in the first week and kept.' },
      { q: 'Do you work with teams abroad?', a: 'Most of my clients are outside Portugal. We talk on calls and share one board.' },
      { q: 'What files do I get?', a: 'Every source file, exported assets and a short guide, all yours to keep and change.' },
    ],
  },

  close: {
    title: ['Have something', 'to *make?*'],
    text: 'Tell me what you are making and when it needs to launch.',
    copy: 'Copy email',
    copied: 'Copied',
    button: 'Start a project',
  },

  footer: {
    rights: 'All rights reserved.',
    top: 'Back to top',
  },

  about: {
    title: ['Ines Marlow,', '*designer.*'],
    text: 'Independent since 2022, in a small studio in Lisbon. Before that, eight years at a branding agency in London.',
    facts: [{ value: '4', label: 'Projects a season' }, { value: '12', label: 'Years in design' }, { value: '9', label: 'Countries worked with' }],
    storyTitle: 'How I *got here*',
    story: [
      { when: '2014', what: 'Junior designer at a branding agency in London: packaging for supermarkets.' },
      { when: '2018', what: 'Senior designer on identities for food, drink and retail brands.' },
      { when: '2021', what: 'Design lead on the agency’s first app work.' },
      { when: '2022', what: 'Moved to Lisbon and opened a studio of one.' },
    ],
    toolsTitle: 'What I work *with*',
    tools: ['Figma', 'Illustrator', 'Glyphs', 'Blender', 'Pen and paper'],
  },

  // The first screen: headline, line and buttons over the design board (DesignCanvas). Frame names sit above each frame.
  canvas: {
    eyebrow: 'Independent designer in Lisbon',
    title: ['Brands and products', 'people ==keep==.'],
    text: 'I am Ines Marlow. I design identities, packaging and interfaces for small companies, from the first mark to the last file.',
    cta: 'Start a project',
    ctaHref: '/contact',
    second: 'See the work',
    secondHref: '#work',
    note: 'Two spots open for spring',
    // Read by screen readers for the board, and shown on its toolbar.
    label: 'Design board',
    zoomIn: 'Zoom in',
    zoomOut: 'Zoom out',
    fit: 'Fit the board',
    // The collaborator whose cursor moves across the board.
    cursor: 'Dani · Orto',
    type: { frame: 'Lumen / Type', family: 'Bricolage Grotesque', sample: 'Aa', weights: 'Light · Regular · Bold' },
    palette: { frame: 'Lumen / Colour', names: ['Signal', 'Glow', 'Mist', 'Ink', 'Stone'] },
    marks: { frame: 'Marks', names: ['lumen', 'orto', 'kiln'] },
    app: { frame: 'Tessa / Home', label: 'Available balance', amount: '$12,480.00', change: '+4.2% this month', send: 'Send', add: 'Add money' },
    checklist: { frame: 'Lumen / Launch', items: ['Mark and wordmark', 'Box dieline', 'Retail shelf test', 'Printer proofs'], done: 3 },
    layout: { frame: 'Orto / Home page' },
    comment: { initials: 'IM', text: 'Trying the leaf 10% heavier so it holds on the jar lids.' },
    notes: [
      { quote: 'Ines found the idea in our first call and never let go of it.', name: 'Rita Sousa', role: 'Founder, Orto' },
      { quote: 'The boxes sold out before the lamps did.', name: 'Jonas Berg', role: 'Lumen' },
      { quote: 'Every file was where she said it would be.', name: 'Maya Chen', role: 'Head of product, Tessa' },
    ],
  },

  contact: {
    eyebrow: 'Contact',
    title: ['Start', 'a *project*'],
    text: 'Tell me what you are making and when it needs to launch. I reply within one working day, usually with a few questions and a time to talk.',
    fields: { name: 'Name', email: 'Email', company: 'Company', message: 'What are you making, and by when?' },
    required: '(required)',
    send: 'Send message',
    sending: 'Sending…',
    sent: 'Thank you! I will reply within one working day.',
    off: 'This form is not connected yet, so nothing was sent. Please email us at', // the form says this (plus the address) while no form key is set (README: Contact form)
    error: 'Something went wrong. Please email us instead.',
    consent: 'By sending this form you agree to our privacy notice.',
  },

  notFound: {
    text: 'This page could not be ==found==.',
    back: 'Back to home',
  },

  privacy: {
    title: 'Privacy notice',
    updated: 'Last updated',
    date: '30 September 2026',
    // Sample text: have it checked for your business and country.
    sections: [
      { h: 'Who we are', p: 'This website is run by Ines Marlow, an independent designer based in Lisbon, Portugal. I am responsible for the personal information you share with me here. Questions? Email me at the address below.' },
      { h: 'What we collect', p: 'Only what you send me: your name, email address, company and message when you use the contact form. I do not sell or rent your information.' },
      { h: 'Why we use it', p: 'To reply to you and follow up on what you asked. Our legal basis is your consent and our legitimate interest in answering enquiries (GDPR Art. 6(1)(a) and (f)).' },
      // With analytics switched on in site.ts, name the service here (Plausible is cookieless; Google Analytics loads only after consent).
      { h: 'Who processes it', p: 'Form messages are delivered by Web3Forms, which processes them under its own privacy policy.' },
      { h: 'How long we keep it', p: 'Messages are kept while we answer and follow up, and no longer than two years after our last contact.' },
      { h: 'Your rights', p: 'Under the GDPR you can ask to see, correct, move or delete your data, and object to or restrict its use. Email me and I will answer within one month. You can also complain to the Portuguese data protection authority, the CNPD, at', link: 'https://www.cnpd.pt/' },
      // With Google Analytics switched on, say that its cookies are set only after the visitor accepts them in the banner.
      { h: 'Cookies', p: 'This website sets no cookies and does not track you across other sites.' },
    ],
  },

  consent: {
    text: 'We use analytics cookies to see which pages help people. Is that okay?',
    more: 'Privacy notice',
    accept: 'Accept',
    decline: 'No thanks',
  },
};
