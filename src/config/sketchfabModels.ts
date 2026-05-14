/**
 * Sketchfab models suitable for this hero (download as .glb from each page).
 * Licenses vary; confirm on the model page before commercial use.
 */
export const SKETCHFAB_MODELS = {
  phoenixCelumdemo:
    'https://sketchfab.com/3d-models/phoenix-bird-addc506a419c419aaf67ff7b415e2030',
  phoenixZakyora:
    'https://sketchfab.com/3d-models/phoenix-bird-0ca19efb8c6741bda5a634cad8ef1b7b',
  phoenixSketchfabDemo:
    'https://sketchfab.com/3d-models/real-time-bones-demo-phoenix-bird-6a8d1fd20a1f46e988d9d06e028f75a0',
  /** Search “gold number” / “anniversary numeral” on Sketchfab for a closer match to the concept art. */
  searchGoldNumerals: 'https://sketchfab.com/search?q=gold%20number&type=models',
} as const

/** Place `phoenix_bird.glb` in `public/models/`. Override with `VITE_PHOENIX_GLB`. */
export const LOCAL_PHOENIX_PATH = '/models/phoenix_bird.glb'
