import type { Product } from "../../types";

// Imágenes apuntan a un placeholder genérico hasta que se descarguen las
// fotos reales de producto desde Figma (ver skill figma-design-to-code).
const PLACEHOLDER = `${import.meta.env.BASE_URL}assets/placeholder-product.svg`;

export const products: Product[] = [
  {
    id: "1",
    slug: "camara-domo-4mp-hikvision",
    sku: "DS-2CD1143G0",
    name: "Cámara Domo IP 4MP Hikvision",
    brand: "hikvision",
    categoryId: "cctv",
    shortDescription: "Cámara domo IP 4MP con visión nocturna IR 30m.",
    description:
      "Cámara domo IP de 4 megapíxeles con compresión H.265+, visión nocturna infrarroja de hasta 30 metros e IP67 para exteriores.",
    price: 200,
    images: [PLACEHOLDER],
    specs: [
      { label: "Resolución", value: "4MP" },
      { label: "Lente", value: "2.8mm" },
      { label: "IR", value: "30m" },
      { label: "Protección", value: "IP67" },
    ],
    featured: true,
  },
  {
    id: "2",
    slug: "camara-bullet-2mp-imou",
    sku: "IPC-F22FP",
    name: "Cámara Bullet IP 2MP Imou",
    brand: "imou",
    categoryId: "cctv",
    shortDescription: "Cámara bullet IP 2MP con detección de movimiento inteligente.",
    description:
      "Cámara bullet IP de 2 megapíxeles con detección de movimiento por IA, visión nocturna a color y resistencia IP67.",
    price: 95,
    images: [PLACEHOLDER],
    specs: [
      { label: "Resolución", value: "2MP" },
      { label: "Lente", value: "4mm" },
      { label: "IR", value: "30m" },
      { label: "Protección", value: "IP67" },
    ],
    featured: true,
  },
  {
    id: "3",
    slug: "panel-alarma-honeywell",
    sku: "VISTA-48LA",
    name: "Panel de Alarma Honeywell Vista 48",
    brand: "honeywell",
    categoryId: "alarmas",
    shortDescription: "Panel de alarma cableado/inalámbrico híbrido, 48 zonas.",
    description:
      "Panel de control de alarma híbrido que soporta hasta 48 zonas cableadas e inalámbricas, compatible con comunicador IP/celular.",
    price: 340,
    images: [PLACEHOLDER],
    specs: [
      { label: "Zonas", value: "48" },
      { label: "Tipo", value: "Híbrido" },
      { label: "Comunicación", value: "IP/Celular" },
    ],
    featured: true,
  },
  {
    id: "4",
    slug: "control-acceso-facial-dahua",
    sku: "ASI7213Y-T1",
    name: "Control de Acceso Facial Dahua",
    brand: "dahua",
    categoryId: "control-acceso",
    shortDescription: "Terminal de control de acceso con reconocimiento facial.",
    description:
      "Terminal de control de acceso con reconocimiento facial y tarjeta, pantalla táctil de 2.8 pulgadas, capacidad para 3000 rostros.",
    price: 410,
    images: [PLACEHOLDER],
    specs: [
      { label: "Capacidad", value: "3000 rostros" },
      { label: "Pantalla", value: "2.8\"" },
      { label: "Autenticación", value: "Facial / Tarjeta" },
    ],
  },
  {
    id: "5",
    slug: "nvr-16-canales-hikvision",
    sku: "DS-7616NI-K2",
    name: "NVR 16 Canales Hikvision",
    brand: "hikvision",
    categoryId: "cctv",
    shortDescription: "Grabador NVR de 16 canales con soporte para 4K.",
    description:
      "Grabador de video en red (NVR) de 16 canales, resolución de grabación hasta 8MP, 2 bahías de disco duro.",
    price: 275,
    images: [PLACEHOLDER],
    specs: [
      { label: "Canales", value: "16" },
      { label: "Resolución máx.", value: "8MP" },
      { label: "Bahías HDD", value: "2" },
    ],
  },
];
