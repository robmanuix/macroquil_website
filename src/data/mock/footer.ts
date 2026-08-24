export interface FooterColumn {
  title: string;
  links: string[];
}

export const footerColumns: FooterColumn[] = [
  {
    title: "Nosotros",
    links: [
      "Empresa",
      "Nuestra Historia",
      "Nuestras Oficinas",
      "Política de Envio",
      "Política de Privacidad",
      "Términos y Condiciones",
      "Devolución y Garantía",
    ],
  },
  {
    title: "Categorías",
    links: [
      "Promo y Outlet",
      "Energía",
      "Alarmas/Intrusión/Casa Inteligente",
      "Video Vigilancia",
      "Control de accesos",
      "Detección de incendios",
      "Cableado",
      "GPS/Telemática/Señalización",
    ],
  },
  {
    title: "Destacados",
    links: ["Catálogo", "Oferta del Mes"],
  },
  {
    title: "Informativos",
    links: ["Blog", "Noticias & Eventos", "Descargables", "Preguntas Frecuente"],
  },
  {
    title: "Zona Clientes",
    links: ["Iniciar Sesión", "Registrarse"],
  },
];

export const socialLinks = [
  { name: "facebook", icon: `${import.meta.env.BASE_URL}assets/icons/icon-facebook.svg`, href: "https://www.facebook.com/macroquil" },
  { name: "instagram", icon: `${import.meta.env.BASE_URL}assets/icons/icon-instagram.svg`, href: "https://www.instagram.com/macroquil.ec/" },
  { name: "linkedin", icon: `${import.meta.env.BASE_URL}assets/icons/icon-linkedin.svg`, href: "https://www.linkedin.com/company/macroquil-s-a-/" },
  { name: "youtube", icon: `${import.meta.env.BASE_URL}assets/icons/icon-youtube.svg`, href: "https://www.youtube.com/@macroquil" },
  { name: "tiktok", icon: `${import.meta.env.BASE_URL}assets/icons/icon-tiktok.svg`, href: "https://www.tiktok.com/@macroquil" },
];

export const paymentMethods = [
  { name: "Visa", icon: `${import.meta.env.BASE_URL}assets/icons/payment-visa.png` },
  { name: "Amex", icon: `${import.meta.env.BASE_URL}assets/icons/payment-amex.png` },
  { name: "Maestro", icon: `${import.meta.env.BASE_URL}assets/icons/payment-maestro.png` },
  { name: "JCB", icon: `${import.meta.env.BASE_URL}assets/icons/payment-jcb.png` },
  { name: "Discover", icon: `${import.meta.env.BASE_URL}assets/icons/payment-discover.png` },
];
