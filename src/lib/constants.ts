// import.meta.env.BASE_URL refleja el `base` de astro.config.mjs (con
// slash final) — necesario para que los links funcionen bajo el subpath
// de GitHub Pages (/macroquil_website/).
export const ROUTES = {
  HOME: import.meta.env.BASE_URL,
  NOSOTROS: `${import.meta.env.BASE_URL}nosotros`,
  PRODUCTOS: `${import.meta.env.BASE_URL}productos`,
  producto: (slug: string) => `${import.meta.env.BASE_URL}productos/${slug}`,
  CONTACTENOS: `${import.meta.env.BASE_URL}contactenos`,
} as const;
