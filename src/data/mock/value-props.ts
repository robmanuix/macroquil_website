export interface ValueProp {
  icon: string;
  title: string;
  description: string;
}

export const valueProps: ValueProp[] = [
  {
    icon: `${import.meta.env.BASE_URL}assets/icons/icon-security-blindaje.svg`,
    title: "Blindaje de Activos e Infraestructura",
    description:
      "Protección perimetral y tecnológica adaptada a cada nivel de riesgo. Mitiga pérdidas económicas por intrusiones, robos o sabotajes, asegurando la continuidad total de la operación o la tranquilidad del hogar.",
  },
  {
    icon: `${import.meta.env.BASE_URL}assets/icons/icon-security-camera.svg`,
    title: "Monitoreo Inteligente y Automatización",
    description:
      "Transforma la seguridad reactiva en preventiva. Permite el control total y en tiempo real (vía apps o centros de control) de hogares, empresas e industrias, reduciendo la dependencia de vigilancia física tradicional.",
  },
  {
    icon: `${import.meta.env.BASE_URL}assets/icons/icon-fingerprint.svg`,
    title: "Soluciones Llave en Mano",
    description:
      "El cliente delega todo en un solo proveedor, desde el diagnóstico de la infraestructura hasta la instalación final, garantizando sistemas compatibles, escalables y sin brechas de seguridad.",
  },
];
