export interface HeroSlide {
  eyebrow: string;
  title: string[];
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  image: string;
}

// Fase 1: un solo slide con contenido real extraído de Figma (nodeId 2154:465).
// El componente ya soporta un arreglo de slides para cuando se agreguen 2-4 más.
export const heroSlides: HeroSlide[] = [
  {
    eyebrow: "SERIES",
    title: ["Vigilancia Inteligente", "de Vanguardia"],
    description:
      "Un sistema de vigilancia innovador que permite acceso rápido y seguro sin contacto.",
    primaryCta: { label: "Comprar ahora", href: "/productos" },
    secondaryCta: { label: "Más información", href: "/productos" },
    image: "/assets/hero/hero-slide-01.png",
  },
];
