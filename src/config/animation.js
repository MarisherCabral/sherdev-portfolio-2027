// Animation settings (speeds, distances and angles for every animation)

export const SMOOTH_SCROLL = {
  duration: 1.2, // seconds
}

export const HERO_INTRO = {
  startDelay: 150, // milliseconds
  stagger: 110, // milliseconds between each block
  duration: 900, // milliseconds
  distance: 28, // pixels
  ease: 'outExpo',
}

export const LOGO_ANCHORS = {
  start: '[data-logo-anchor="hero"]',
  end: '[data-logo-anchor="about"]',
}

export const LOGO_JOURNEY = {
  endPosition: 'center 40%',
  scrubSmoothing: 0.6, // seconds
  travelEase: 'power1.out',
  spinEase: 'power1.inOut',

  turnsX: 1, // full flips
  turnsY: 1, // full spins
  tiltZ: 0.35, // radians

  floatDistance: 8, // pixels
  floatSpeed: 1.2,
  swayAngle: 0.18, // radians
  swaySpeed: 0.8,

  appearSpeed: 4,
}

export const NAV_LOGO = {
  secondsPerTurn: 6,
  scale: 1.8,
}

export const LOGO_MODEL = {
  depth: 0.16,
  bevel: 0.012,
}

export const HERO_WORDMARK_SCROLL = {
  minScreenWidth: 1024, // pixels; smaller screens skip this effect
  scale: 1.25, // how big SHER and DEV_ get by the time the hero has scrolled away
}
