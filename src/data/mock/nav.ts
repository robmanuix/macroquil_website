import type { NavItem } from "../../types";

// Estructura acordada con el cliente. "Nosotros", "Servicios en Línea" e
// "Informativos" son dropdowns con submenú real; "Quiénes Somos" ya apunta a
// /nosotros (página existente); el resto de los hijos todavía no tiene
// página propia en esta fase, así que quedan como placeholder ("#") hasta
// que se construyan (ver Sitemap TO-BE, pendiente en ../../../CLAUDE.md).
export const mainNav: NavItem[] = [
  { label: "Inicio", href: import.meta.env.BASE_URL },
  {
    label: "Nosotros",
    dropdown: true,
    children: [
      { label: "Quiénes Somos", href: `${import.meta.env.BASE_URL}nosotros` },
      { label: "Nuestras Marcas", href: "#" },
    ],
  },
  { label: "Productos", href: `${import.meta.env.BASE_URL}productos` },
  {
    label: "Servicios en Línea",
    dropdown: true,
    children: [
      { label: "Recursos de Marketing", href: "#" },
      { label: "Seguimiento RMA", href: "#" },
      { label: "Cotizador Online", href: "#" },
      { label: "Soporte Técnico", href: "#" },
    ],
  },
  {
    label: "Informativos",
    dropdown: true,
    children: [
      { label: "Eventos", href: "#" },
      { label: "Blogs", href: "#" },
    ],
  },
  { label: "Contáctenos", href: `${import.meta.env.BASE_URL}contactenos` },
];
