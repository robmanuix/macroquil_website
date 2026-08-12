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
  { name: "facebook", icon: "/assets/icons/icon-facebook.svg", href: "https://facebook.com/macroquil" },
  { name: "youtube", icon: "/assets/icons/icon-youtube.svg", href: "#" },
  { name: "instagram", icon: "/assets/icons/icon-instagram.svg", href: "https://instagram.com/macroquil" },
  { name: "linkedin", icon: "/assets/icons/icon-linkedin.svg", href: "#" },
];

export const paymentMethods = [
  { name: "Visa", icon: "/assets/icons/payment-visa.png" },
  { name: "Amex", icon: "/assets/icons/payment-amex.png" },
  { name: "Maestro", icon: "/assets/icons/payment-maestro.png" },
  { name: "JCB", icon: "/assets/icons/payment-jcb.png" },
  { name: "Discover", icon: "/assets/icons/payment-discover.png" },
];
