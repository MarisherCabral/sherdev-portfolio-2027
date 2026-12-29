// Reads a CSS variable from globals.css (used by the 3D logo for its colors)

export function readCssVar(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim()
}
