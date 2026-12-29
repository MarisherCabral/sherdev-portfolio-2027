// Hero section text and photo

import heroImage from '../../public/images/hero_image_prepared.webp'

export const hero = {
  wordmark: {
    top: 'SHER',
    bottom: 'DEV_',
    accessibleName: 'Marisher Cabral',
  },

  tagline: [
    { text: 'I TURN IDEAS', accent: true },
    { text: 'INTO DIGITAL', accent: false },
    { text: 'EXPERIENCES', accent: false },
    { text: 'THAT WORK.', accent: false },
  ],

  nameTag: {
    name: 'Marisher Cabral',
    role: 'WEB DEVELOPER · CREATIVE PROBLEM SOLVER',
  },

  phases: [
    { number: '001', prefix: 'STAGE', name: 'EXPLORE' },
    { number: '002', prefix: 'STAGE', name: 'DESIGN' },
    { number: '003', prefix: 'STAGE', name: 'BUILD' },
    { number: '004', prefix: 'STAGE', name: 'SHIP' },
  ],

  //nakalimutan ko name ng startup nyo teh, palitan mo nalang ung F1 don suggest ko HAHAHAHAHAH
  index: {
    label: 'F1/SD',
    year: '2027',
  },

  list: [
    'FULL STACK DEVELOPMENT',
    'UI/UX DESIGN',
    'FRONTEND & BACKEND',
    'INTERFACES & SYSTEMS',
    'IDEAS IN PROGRESS',
  ],

  image: {
    src: heroImage,
    alt: 'Portrait of the developer behind SherDev',
  },
}
