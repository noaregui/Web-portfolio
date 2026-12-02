/**
 * Colors of each project illustration (src/components/ProjectArt.vue), keyed
 * by the project's `art`. `a` is the main tone and `b` a contrasting one; the
 * soft and pale tints and the card backdrop are derived from them in CSS.
 */
const artPalettes = {
  dictation: { a: '#0f766e', b: '#0369a1' }, // deep teal + deep blue
  citations: { a: '#5b3fb0', b: '#0369a1' }, // brand purple + deep blue
  call: { a: '#4f46e5', b: '#f59e0b' }, // indigo + amber
  chat: { a: '#0369a1', b: '#0f766e' }, // deep blue + deep teal
  flow: { a: '#059669', b: '#6366f1' }, // emerald + indigo
  generate: { a: '#d97706', b: '#334155' }, // amber + slate
  database: { a: '#0891b2', b: '#6366f1' }, // cyan + indigo
  wireframe: { a: '#1d4ed8', b: '#334155' }, // blue + slate
}

const FALLBACK = { a: '#6b46c1', b: '#0ea5e9' }

export function artPalette(type) {
  return artPalettes[type] ?? FALLBACK
}
