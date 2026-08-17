import type { Brand } from "../../types";

// Logos reales exportados de Figma (nodeId 2154:517, sección "Garantía de
// marcas expertas"). Cada uno conserva su proporción natural — el
// carrusel los muestra a una altura fija con ancho automático.
export const brands: Brand[] = [
  { id: "beaucoup", slug: "beaucoup", name: "Beaucoup", logo: "/assets/logos/brand-beaucoup.png" },
  { id: "hikvision", slug: "hikvision", name: "Hikvision", logo: "/assets/logos/brand-hikvision.svg" },
  { id: "dexson", slug: "dexson", name: "Dexson (Schneider Electric)", logo: "/assets/logos/brand-dexson.png" },
  { id: "ezviz", slug: "ezviz", name: "Ezviz", logo: "/assets/logos/brand-ezviz.png" },
  { id: "honeywell", slug: "honeywell", name: "Honeywell", logo: "/assets/logos/brand-honeywell.png" },
  {
    id: "western-digital",
    slug: "western-digital",
    name: "Western Digital",
    logo: "/assets/logos/brand-western-digital.png",
  },
];
