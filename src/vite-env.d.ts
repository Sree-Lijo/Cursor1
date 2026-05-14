/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_PHOENIX_GLB?: string
  readonly VITE_USE_SKETCHFAB_PHOENIX?: string
  readonly VITE_USE_PROCEDURAL_PHOENIX?: string
  readonly VITE_PHOENIX_NO_FLY_IN?: string
  readonly VITE_GLTF_DRACO?: string
  readonly VITE_GLTF_MESHOPT?: string
  readonly VITE_PHOENIX_CLIP?: string
  readonly VITE_PHOENIX_FLY_CLIP?: string
  readonly VITE_PHOENIX_SIT_CLIP?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
