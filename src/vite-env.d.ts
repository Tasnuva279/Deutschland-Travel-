/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_GERMANY_TOURISM_KG_API_KEY?: string;
  readonly VITE_WIKIMEDIA_ENABLED?: string;
  readonly VITE_BRIGHTSKY_ENABLED?: string;
  readonly VITE_TRANSITOUS_ENABLED?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
