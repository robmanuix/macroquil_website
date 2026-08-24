import type { Product } from "../../types";
import inCie1060 from "../../assets/products/in-cie-1060.png";
import inElc6012 from "../../assets/products/in-elc-6012-net-wifi.png";
import inSir3000 from "../../assets/products/in-sir-3000.png";
import resVista48la from "../../assets/products/res-vista-48la.png";
import risRp432 from "../../assets/products/ris-rp432mp0000a.png";
import risRk315dt from "../../assets/products/ris-rk315dt.jpg";
import vipSti102 from "../../assets/products/vip-sti-102.jpg";
import vipPh105 from "../../assets/products/vip-ph105.jpg";
import vip712 from "../../assets/products/vip-712.png";
import ggGtg303 from "../../assets/products/gg-gtg-303.png";
import hoHc35wb5r3 from "../../assets/products/ho-hc35wb5r3.png";
import ge43071104 from "../../assets/products/ge-43071104.jpg";
import flEs1000x from "../../assets/products/fl-es-1000x.jpg";
import hid20nks from "../../assets/products/hid-20nks-01-000000.jpg";
import hidRdrseu909k from "../../assets/products/hid-rdrseu909k00000.jpg";
import ebsLx30bQ40t from "../../assets/products/ebs-lx30b-q40t.png";
import fzNt1011 from "../../assets/products/fz-nt-1011.jpg";
import hkDsPwa48 from "../../assets/products/hk-ds-pwa48-e-wb.png";
import hkDsPk1 from "../../assets/products/hk-ds-pk1-e-wb.jpg";
import hkDsPd201p10 from "../../assets/products/hk-ds-pd201p10-wb.png";

// Catálogo real entregado por el cliente (planilla de 20 referencias con
// fotos, precios y descripciones — ver Drive compartido). Los nombres se
// limpiaron desde el campo "Nombre" crudo de la planilla (venía con código
// interno y specs encadenadas con "|"); esas specs pasaron a `specs`. Las
// fotos se descargaron directo del endpoint de imagen de su Odoo actual
// (macroquil.com/web/image/product.template/{id}/image_1024), a partir del
// id incluido en la URL de la columna "Imagen".
export const products: Product[] = [
  {
    id: "1",
    slug: "central-incendio-direccionable-intelbras",
    sku: "IN-CIE-1060",
    datasheets: [{ label: "Ficha Técnica", url: "https://drive.google.com/file/d/1tiCaJhgztCSQolAVltaoz_iYFT4e-0Km/view?usp=drive_link" }],
    name: "Central de Incendio Direccionable 60 Dispositivos Intelbras",
    brand: "intelbras",
    categoryId: "incendio",
    shortDescription:
      "Centraliza la detección y alarma de incendio mediante un lazo direccionable Clase A con capacidad para hasta 60 dispositivos.",
    description:
      "Gestiona hasta 60 dispositivos direccionables mediante un lazo Clase A con recorrido máximo de 1.500 m. Su configuración puede realizarse por Wi-Fi mediante el software Programador CIE, facilitando la puesta en marcha y los ajustes desde un computador o dispositivo compatible. Incorpora protección contra sobretensiones en el lazo y cumple con los requisitos de la norma NBR 7240-2.",
    price: 165.4,
    images: [inCie1060],
    specs: [
      { label: "Dispositivos", value: "Hasta 60 direccionables" },
      { label: "Lazo", value: "Clase A, máx. 1.500 m" },
      { label: "Configuración", value: "Wi-Fi (Programador CIE)" },
      { label: "Alimentación", value: "100–240 VAC, 50/60 Hz" },
      { label: "Certificación", value: "NBR 7240-2" },
    ],
    featured: true,
  },
  {
    id: "2",
    slug: "electrificador-smart-intelbras",
    sku: "IN-ELC-6012-NET/WIFI",
    datasheets: [{ label: "Ficha Técnica", url: "https://drive.google.com/file/d/1Hfmg8XUCgytwA4OuUXwImY56OYb8qDr4/view?usp=drive_link" }],
    name: "Electrificador Smart 8 Zonas Wi-Fi Intelbras",
    brand: "intelbras",
    categoryId: "perimetral",
    shortDescription:
      "Central electrificadora con conexión Wi-Fi para controlar y supervisar cercas eléctricas mediante aplicación móvil.",
    description:
      "Protege perímetros mediante pulsos de alta tensión y detecta cortes, pérdidas de retorno o manipulaciones en la cerca eléctrica. Incluye módulo Wi-Fi Connect para activar, desactivar, configurar y consultar eventos desde la aplicación, sin depender de una central de alarma adicional.",
    price: 73.12,
    images: [inElc6012],
    specs: [
      { label: "Alcance de cerca", value: "Hasta 7.000 m" },
      { label: "Zonas", value: "7 inalámbricas + 1 cableada" },
      { label: "Tensión", value: "12.000–18.000 V pulsativos" },
      { label: "Conectividad", value: "Wi-Fi 2,4 GHz + App" },
      { label: "Protección", value: "IPX4" },
    ],
  },
  {
    id: "3",
    slug: "sirena-cableada-intelbras",
    promo: true,
    sku: "IN-SIR-3000",
    datasheets: [{ label: "Ficha Técnica", url: "https://drive.google.com/file/d/1eFMk7L85gDOFPhdlvU8N6yhpACTGjFiX/view?usp=drive_link" }],
    name: "Sirena Cableada 120dB Intelbras",
    brand: "intelbras",
    categoryId: "alarmas",
    shortDescription:
      "Genera una alerta sonora de alta intensidad para señalización de eventos en sistemas de alarma y electrificadores compatibles.",
    description:
      "Opera con alimentación de 9 a 15 VDC y utiliza una sirena magnética de un tono con potencia sonora aproximada de 120 dB a 1 metro. Su carcasa de ABS está diseñada para instalación en ambientes protegidos de lluvia, niebla y salpicaduras.",
    price: 16.54,
    images: [inSir3000],
    specs: [
      { label: "Alimentación", value: "9–15 VDC" },
      { label: "Potencia sonora", value: "120 dB a 1 m" },
      { label: "Tono", value: "1 (magnético)" },
      { label: "Uso", value: "Ambientes semiabiertos" },
    ],
  },
  {
    id: "4",
    slug: "panel-alarma-vista48-resideo",
    sku: "RES-VISTA-48LA",
    datasheets: [{ label: "Ficha Técnica", url: "https://drive.google.com/file/d/1vZS1hjQxGMFoS0XlP0T1IVlGvr8_6kny/view?usp=drive_link" }],
    name: "Panel de Alarma Vista 48 Resideo",
    brand: "resideo",
    categoryId: "alarmas",
    shortDescription: "Panel de control de alarma cableado, de 8 a 48 zonas.",
    description:
      "Panel de control de alarma Resideo (Honeywell) que soporta de 8 a 48 zonas, base de sistemas de intrusión residenciales y comerciales de mediana escala.",
    price: 70.56,
    images: [resVista48la],
    specs: [{ label: "Zonas", value: "8 a 48" }],
    featured: true,
  },
  {
    id: "5",
    slug: "central-alarma-lightsys-plus-risco",
    sku: "RIS-RP432MP0000A",
    datasheets: [{ label: "Ficha Técnica", url: "https://drive.google.com/file/d/1PgabbHIw_hWjQGyCr-JUv4eYjNnPyzN9/view?usp=drive_link" }],
    name: "Central de Alarma LightSYS Plus Wi-Fi/IP Risco",
    brand: "risco-group",
    categoryId: "alarmas",
    shortDescription: "Central de alarma con módulo Wi-Fi e IP, incluye mainboard, fuente y caja.",
    description:
      "Central de alarma LightSYS Plus de Risco con módulo de comunicación Wi-Fi e IP integrado. El kit incluye mainboard, fuente de alimentación y caja metálica.",
    price: 184.68,
    images: [risRp432],
    specs: [
      { label: "Conectividad", value: "Wi-Fi + IP" },
      { label: "Incluye", value: "Mainboard, fuente y caja" },
    ],
  },
  {
    id: "6",
    slug: "detector-movimiento-watchout-risco",
    sku: "RIS-RK315DT",
    datasheets: [{ label: "Ficha Técnica", url: "https://drive.google.com/file/d/1Eqil5RDTFuE2rsmYN9IUqhbtrnSV9Ttn/view?usp=drive_link" }],
    name: "Detector de Movimiento Exterior WatchOUT Risco",
    brand: "risco-group",
    categoryId: "alarmas",
    shortDescription: "Detector de movimiento para exteriores de doble tecnología, 23 metros de alcance.",
    description:
      "Detector de movimiento Risco WatchOUT para exteriores, con doble tecnología (DT) para reducir falsas alarmas y un alcance de hasta 23 metros.",
    price: 179.0,
    images: [risRk315dt],
    specs: [
      { label: "Alcance", value: "23 m" },
      { label: "Tecnología", value: "Doble tecnología (DT)" },
      { label: "Uso", value: "Exterior" },
    ],
  },
  {
    id: "7",
    slug: "cubierta-estacion-manual-vipertek",
    sku: "VIP-STI-102",
    name: "Cubierta Protectora para Estación Manual Vipertek",
    brand: "vipertek",
    categoryId: "incendio",
    shortDescription: "Cubierta protectora compatible con la estación manual VIP-MS-102.",
    description:
      "Cubierta protectora Vipertek diseñada para prevenir activaciones accidentales o vandalismo en estaciones manuales de incendio VIP-MS-102.",
    price: 49.53,
    images: [vipSti102],
    specs: [{ label: "Compatible con", value: "VIP-MS-102" }],
  },
  {
    id: "8",
    slug: "detector-humo-fotoelectrico-vipertek",
    promo: true,
    sku: "VIP-PH105",
    datasheets: [{ label: "Ficha Técnica", url: "https://drive.google.com/file/d/1zkMkhSsKF3-Odm5tZQYAQdfZURjmqtIP/view?usp=drive_link" }],
    name: "Detector de Humo Fotoeléctrico 4 Hilos Vipertek",
    brand: "vipertek",
    categoryId: "incendio",
    shortDescription: "Detector de humo fotoeléctrico de 4 hilos con salida de relé, incluye base.",
    description:
      "Detector de humo fotoeléctrico Vipertek de 4 hilos, alimentado a 12–24 VDC, con salida de relé para integración con paneles de incendio convencionales. Incluye base de montaje.",
    price: 10.25,
    images: [vipPh105],
    specs: [
      { label: "Alimentación", value: "12–24 VDC" },
      { label: "Salida", value: "Relé" },
      { label: "Incluye", value: "Base de montaje" },
    ],
  },
  {
    id: "9",
    slug: "bateria-sellada-12v-vipertek",
    sku: "VIP-712",
    datasheets: [{ label: "Ficha Técnica", url: "https://drive.google.com/file/d/1yFAMGe_ot_t9e4mxUJ2az8MfqQCMtSzy/view?usp=drive_link" }],
    name: "Batería Sellada Recargable 12V 7Ah Vipertek",
    brand: "vipertek",
    categoryId: "respaldo-energia",
    shortDescription: "Batería sellada recargable de respaldo, 12V 7Ah.",
    description:
      "Batería sellada recargable Vipertek de 12V y 7Ah, de uso general como respaldo de energía para paneles de alarma, incendio y electrificadores.",
    price: 11.49,
    images: [vip712],
    specs: [
      { label: "Voltaje", value: "12 V" },
      { label: "Capacidad", value: "7 Ah" },
      { label: "Tipo", value: "Sellada recargable" },
    ],
  },
  {
    id: "10",
    slug: "barrera-acceso-vehicular-gateguard",
    sku: "GG-GTG-303",
    datasheets: [{ label: "Ficha Técnica", url: "https://drive.google.com/file/d/1wVYzKs3K4BI8HocWgh7BY57UC10Kr2tP/view?usp=drive_link" }],
    name: "Barrera de Acceso Vehicular 6m GateGuard",
    brand: "gateguard",
    categoryId: "control-acceso",
    shortDescription: "Barrera vehicular automática, incluye brazo de 6 metros.",
    description:
      "Barrera de acceso vehicular GateGuard, incluye brazo de 6 metros. Solución robusta para control de ingreso vehicular en condominios, empresas e industrias.",
    price: 560.28,
    images: [ggGtg303],
    specs: [{ label: "Brazo", value: "6 m (incluido)" }],
  },
  {
    id: "11",
    slug: "camara-bala-ip-5mp-honeywell",
    sku: "HO-HC35WB5R3",
    datasheets: [{ label: "Ficha Técnica", url: "https://drive.google.com/file/d/1NuC0TevEL1G8yi26bc8jDAbdtS8WCa7P/view?usp=drive_link" }],
    name: "Cámara Bala IP 5MP Honeywell",
    brand: "honeywell",
    categoryId: "cctv",
    shortDescription: "Cámara bala IP de 5MP con WDR, IR 50m y audio bidireccional, para exteriores.",
    description:
      "Cámara bala IP Honeywell de 5 megapíxeles con WDR de 120dB, visión nocturna infrarroja de hasta 50 metros, alimentación PoE/12VDC y audio bidireccional. Carcasa IK10 e IP66/IP67 para uso exterior.",
    price: 197.99,
    images: [hoHc35wb5r3],
    specs: [
      { label: "Resolución", value: "5 MP" },
      { label: "Lente", value: "2.8 mm" },
      { label: "IR", value: "50 m" },
      { label: "WDR", value: "120 dB" },
      { label: "Alimentación", value: "PoE / 12 VDC" },
      { label: "Protección", value: "IK10, IP66/IP67" },
    ],
    featured: true,
  },
  {
    id: "12",
    slug: "cable-incendio-fpl-genesis",
    sku: "GE-43071104",
    datasheets: [{ label: "Ficha Técnica", url: "https://drive.google.com/file/d/1JMqUcLp-Ay2cXV5mkmb9iVZ5VRRXdM07/view?usp=drive_link" }],
    name: "Cable de Incendio FPL 4x18 Genesis",
    brand: "genesis",
    categoryId: "redes",
    shortDescription: "Cable para sistemas de incendio, calibre 4x18 AWG, color rojo.",
    description:
      "Cable Genesis tipo FPL para instalaciones de sistemas de detección y alarma de incendio, calibre 4x18 AWG, color rojo para identificación normativa.",
    price: 307.87,
    images: [ge43071104],
    specs: [
      { label: "Calibre", value: "4x18 AWG" },
      { label: "Tipo", value: "FPL" },
      { label: "Color", value: "Rojo" },
    ],
  },
  {
    id: "13",
    slug: "panel-direccionable-incendio-firelite",
    sku: "FL-ES-1000X",
    datasheets: [{ label: "Ficha Técnica", url: "https://drive.google.com/file/d/1-JpOSd8QyH3cWdh0S-BDN9grz83UKQa6/view?usp=drive_link" }],
    name: "Panel Direccionable de Incendio con Comunicador Fire-Lite",
    brand: "firelite-alarms",
    categoryId: "incendio",
    shortDescription: "Panel direccionable de 3 lazos con comunicador integrado, para instalaciones de gran escala.",
    description:
      "Panel direccionable de detección de incendio Fire-Lite con comunicador integrado, 3 lazos con capacidad de 954 puntos por lazo (159 detectores y 159 módulos) y 4 salidas NAC. Gabinete metálico color rojo.",
    price: 1725.23,
    images: [flEs1000x],
    specs: [
      { label: "Lazos", value: "3" },
      { label: "Capacidad por lazo", value: "954 puntos" },
      { label: "Salidas NAC", value: "4" },
      { label: "Gabinete", value: "Metálico, rojo" },
    ],
  },
  {
    id: "14",
    slug: "lectora-signo-20-hid",
    sku: "HID-20NKS-01-000000",
    datasheets: [{ label: "Ficha Técnica", url: "https://drive.google.com/file/d/1-TKAQA78mFaQg9NGAHAK0dzHojiE6UJC/view?usp=drive_link" }],
    name: "Lectora Signo 20 HID",
    brand: "hid",
    categoryId: "control-acceso",
    shortDescription: "Lectora de control de acceso Signo 20.",
    description: "Lectora de control de acceso HID Signo 20, compatible con las principales tecnologías de credenciales del mercado.",
    price: 186.6,
    images: [hid20nks],
    specs: [{ label: "Modelo", value: "Signo 20" }],
  },
  {
    id: "15",
    slug: "lectora-u90-iclass-se-hid",
    sku: "HID-RDRSEU909K00000",
    datasheets: [{ label: "Ficha Técnica", url: "https://drive.google.com/file/d/1CU_x9lqmiTxCc5UVNLMI-T-WrABtoo-h/view?usp=drive_link" }],
    name: "Lectora U90 iCLASS SE UHF HID",
    brand: "hid",
    categoryId: "control-acceso",
    shortDescription: "Lectora de largo alcance iCLASS SE con tecnología UHF y salida Wiegand.",
    description:
      "Lectora HID U90 de la línea iCLASS SE, con tecnología UHF (902–928 MHz) para lectura de largo alcance, interfaz Wiegand y terminación estándar. Acabado color negro.",
    price: 1148.58,
    images: [hidRdrseu909k],
    specs: [
      { label: "Frecuencia", value: "902–928 MHz (UHF)" },
      { label: "Tecnología", value: "iCLASS SE" },
      { label: "Interfaz", value: "Wiegand" },
      { label: "Color", value: "Negro" },
    ],
    featured: true,
  },
  {
    id: "16",
    slug: "transmisor-universal-4g-ebs",
    promo: true,
    sku: "EBS-LX30B-Q40T",
    datasheets: [{ label: "Ficha Técnica", url: "https://drive.google.com/file/d/1hdiEcvd67j8MjK6BikCql5lzMnoBu7ed/view?usp=drive_link" }],
    name: "Transmisor Universal 4G LX30B EBS",
    brand: "ebs",
    categoryId: "alarmas",
    shortDescription: "Transmisor universal 4G con función de conector inteligente GPRS, LTE, SMS y PSTN.",
    description:
      "Transmisor universal EBS LX30B con tecnología 4G/LTE y función de conector inteligente, compatible con comunicación por GPRS, SMS y PSTN para reporte de eventos de paneles de alarma.",
    price: 112.79,
    images: [ebsLx30bQ40t],
    specs: [
      { label: "Tecnología", value: "4G / LTE" },
      { label: "Conectividad", value: "GPRS, SMS, PSTN" },
      { label: "Función", value: "Conector inteligente" },
    ],
  },
  {
    id: "17",
    slug: "ups-1000va-forza",
    promo: true,
    sku: "FZ-NT-1011",
    datasheets: [{ label: "Ficha Técnica", url: "https://drive.google.com/file/d/10z0kwXACTbayqesDuZDrwvM8eQPC8YC2/view?usp=drive_link" }],
    name: "UPS 1000VA/500W Forza",
    brand: "forza",
    categoryId: "respaldo-energia",
    shortDescription: "UPS de respaldo de energía, 1000VA/500W, hasta 32 minutos de autonomía.",
    description:
      "UPS Forza de 1000VA/500W a 120V con 6 tomas NEMA, pensado como respaldo de energía para paneles de alarma, incendio y equipos de red. Autonomía aproximada de 32 minutos.",
    price: 62.52,
    images: [fzNt1011],
    specs: [
      { label: "Potencia", value: "1000 VA / 500 W" },
      { label: "Voltaje", value: "120 V" },
      { label: "Autonomía", value: "~32 min" },
      { label: "Tomas", value: "6 NEMA" },
    ],
  },
  {
    id: "18",
    slug: "panel-alarma-ax-pro-hikvision",
    sku: "HK-DS-PWA48-E-WB",
    datasheets: [{ label: "Ficha Técnica", url: "https://drive.google.com/file/d/12rYFsWY-iErtaZR8Mq_jxQXrFt6kiv0j/view?usp=drive_link" }],
    name: "Panel de Alarma Inalámbrico AX PRO 48 Zonas Hikvision",
    brand: "hikvision",
    categoryId: "alarmas",
    shortDescription: "Panel de alarma inalámbrico de la línea AX PRO, hasta 48 zonas, con LAN/Wi-Fi.",
    description:
      "Panel de alarma inalámbrico Hikvision AX PRO con capacidad para hasta 48 zonas y conectividad LAN/Wi-Fi para reporte de eventos y control remoto.",
    images: [hkDsPwa48],
    specs: [
      { label: "Zonas", value: "Hasta 48" },
      { label: "Conectividad", value: "LAN / Wi-Fi" },
      { label: "Tipo", value: "Inalámbrico" },
    ],
    featured: true,
  },
  {
    id: "19",
    slug: "teclado-inalambrico-ax-pro-hikvision",
    sku: "HK-DS-PK1-E-WB",
    datasheets: [{ label: "Ficha Técnica", url: "https://drive.google.com/file/d/1QViaxfkGHyez_hiLAltJW5pseWhLQmPi/view?usp=drive_link" }],
    name: "Teclado Inalámbrico AX PRO Hikvision",
    brand: "hikvision",
    categoryId: "alarmas",
    shortDescription: "Teclado inalámbrico compatible con paneles de alarma AX PRO.",
    description: "Teclado inalámbrico Hikvision para operación y armado/desarmado de paneles de la línea AX PRO.",
    price: 38.32,
    images: [hkDsPk1],
    specs: [{ label: "Compatible con", value: "AX PRO" }],
  },
  {
    id: "20",
    slug: "detector-pir-inalambrico-ax-home-hikvision",
    sku: "HK-DS-PD201P10-WB",
    datasheets: [{ label: "Ficha Técnica", url: "https://drive.google.com/file/d/1YzxSQGWyO-Ij0HDiBuZ723dLIOP7FJQZ/view?usp=drive_link" }],
    name: "Detector PIR Inalámbrico AX Home Hikvision",
    brand: "hikvision",
    categoryId: "alarmas",
    shortDescription: "Detector de movimiento PIR inalámbrico, 10m de alcance, con inmunidad a mascotas de hasta 24kg.",
    description:
      "Detector PIR inalámbrico Hikvision de la línea AX Home, con alcance de 10 metros y 90° de cobertura. Incluye inmunidad a mascotas de hasta 24 kg.",
    price: 15.82,
    images: [hkDsPd201p10],
    specs: [
      { label: "Alcance", value: "10 m" },
      { label: "Cobertura", value: "90°" },
      { label: "Inmunidad mascotas", value: "Hasta 24 kg" },
    ],
    // Dummy: hasta que Odoo exponga stock real, se deja este único producto
    // sin stock para poder mostrar la variante "Solicitar Cotización" del CTA.
    inStock: false,
  },
];
