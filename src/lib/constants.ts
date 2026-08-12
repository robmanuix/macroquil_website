export const ROUTES = {
  HOME: "/",
  NOSOTROS: "/nosotros",
  PRODUCTOS: "/productos",
  producto: (slug: string) => `/productos/${slug}`,
  CONTACTENOS: "/contactenos",
} as const;
