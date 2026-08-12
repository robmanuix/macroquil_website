import type { NavItem } from "../../types";

// Refleja el orden/labels del bottom-header en Figma (frame Inicio, 2154:460).
// "Productos", "Servicios en Línea" e "Informativos" son dropdowns: en fase 1
// se muestran visualmente (chevron) pero sin submenú funcional.
export const mainNav: NavItem[] = [
  { label: "Inicio", href: "/" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Productos", href: "/productos", dropdown: true },
  { label: "Servicios en Línea", dropdown: true },
  { label: "informativos", dropdown: true },
  { label: "Contáctenos", href: "/contactenos" },
];
