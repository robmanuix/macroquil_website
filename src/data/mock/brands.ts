import type { Brand } from "../../types";

// Logos reales exportados de Figma (nodeId 2154:517, sección "Garantía de
// marcas expertas"). Cada uno conserva su proporción natural — el
// carrusel los muestra a una altura fija con ancho automático.
export const brands: Brand[] = [
  { id: "beaucoup", slug: "beaucoup", name: "Beaucoup", logo: `${import.meta.env.BASE_URL}assets/logos/brand-beaucoup.png` },
  { id: "hikvision", slug: "hikvision", name: "Hikvision", logo: `${import.meta.env.BASE_URL}assets/logos/brand-hikvision.svg` },
  { id: "dexson", slug: "dexson", name: "Dexson (Schneider Electric)", logo: `${import.meta.env.BASE_URL}assets/logos/brand-dexson.png` },
  { id: "ezviz", slug: "ezviz", name: "Ezviz", logo: `${import.meta.env.BASE_URL}assets/logos/brand-ezviz.png` },
  { id: "honeywell", slug: "honeywell", name: "Honeywell", logo: `${import.meta.env.BASE_URL}assets/logos/brand-honeywell.png` },
  {
    id: "western-digital",
    slug: "western-digital",
    name: "Western Digital",
    logo: `${import.meta.env.BASE_URL}assets/logos/brand-western-digital.png`,
  },
];
