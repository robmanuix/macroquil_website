import type { Brand } from "../../types";

// Logos apuntan a un placeholder genérico hasta que se descarguen los
// assets reales de cada marca desde Figma (ver skill figma-design-to-code).
const PLACEHOLDER_LOGO = "/assets/placeholder-logo.svg";

export const brands: Brand[] = [
  { id: "hikvision", slug: "hikvision", name: "Hikvision", logo: PLACEHOLDER_LOGO },
  { id: "imou", slug: "imou", name: "Imou", logo: PLACEHOLDER_LOGO },
  { id: "honeywell", slug: "honeywell", name: "Honeywell", logo: PLACEHOLDER_LOGO },
  { id: "dahua", slug: "dahua", name: "Dahua", logo: PLACEHOLDER_LOGO },
];
