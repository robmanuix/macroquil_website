export type HeroAlign = "left" | "right" | "center";

export interface HeroSlide {
  eyebrow: string;
  title: string[];
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  image: string;
  align: HeroAlign;
}

// Cada imagen fue compuesta dejando el espacio negativo del lado que indica
// su nombre (slide_align_left/right/center), para que el copy se apoye ahí.
export const heroSlides: HeroSlide[] = [
  {
    eyebrow: "AUTOMATIZACIÓN",
    title: ["Control Inteligente", "en la Palma de tu Mano"],
    description:
      "Gestiona cámaras, alarmas y accesos desde un solo panel táctil, en cualquier momento.",
    primaryCta: { label: "Ver catálogo", href: `${import.meta.env.BASE_URL}productos` },
    secondaryCta: { label: "Más información", href: `${import.meta.env.BASE_URL}productos` },
    image: "/assets/hero/slide_align_left.webp",
    align: "left",
  },
  {
    eyebrow: "VIGILANCIA 24/7",
    title: ["Protección Total", "para tu Hogar y Familia"],
    description:
      "Cámaras de videovigilancia de alta definición con monitoreo remoto y alertas en tiempo real.",
    primaryCta: { label: "Comprar ahora", href: `${import.meta.env.BASE_URL}productos` },
    secondaryCta: { label: "Solicitar asesoría", href: `${import.meta.env.BASE_URL}contactenos` },
    image: "/assets/hero/slide_align_right.webp",
    align: "right",
  },
  {
    eyebrow: "MACROQUIL",
    title: ["Seguridad Electrónica", "Simple de Usar"],
    description:
      "Soluciones intuitivas para hogares y empresas, respaldadas por más de 25 años de experiencia.",
    primaryCta: { label: "Conoce nuestras soluciones", href: `${import.meta.env.BASE_URL}productos` },
    secondaryCta: { label: "Contáctanos", href: `${import.meta.env.BASE_URL}contactenos` },
    image: "/assets/hero/slide_align_center.webp",
    align: "center",
  },
];
