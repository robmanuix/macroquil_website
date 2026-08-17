import type { NavItem } from "../../types";

// Refleja el orden/labels del bottom-header en Figma (frame Inicio, 2154:460).
// "Servicios en Línea" e "Informativos" son dropdowns: en fase 1 se
// muestran visualmente (chevron) pero sin submenú funcional. "Productos" es
// un link directo, sin ícono de despliegue.
export const mainNav: NavItem[] = [
  { label: "Inicio", href: "/" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Productos", href: "/productos" },
  { label: "Servicios en Línea", dropdown: true },
  { label: "informativos", dropdown: true },
  { label: "Contáctenos", href: "/contactenos" },
];
