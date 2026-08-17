export interface MissionBlock {
  icon: string;
  title: string;
  paragraphs: string[];
}

export const missionVision: MissionBlock[] = [
  {
    icon: `${import.meta.env.BASE_URL}assets/icons/icon-vision.svg`,
    title: "Misión",
    paragraphs: [
      "Generar confianza a nuestros clientes, ofreciendo equipos de avanzada tecnología, precios competitivos, asesoría técnica de excelencia, seguridad y compromiso.",
      "Tener un personal altamente capacitado con sentido de presencia generando rentabilidad a los accionistas y bienestar a los empleados y la sociedad.",
    ],
  },
  {
    icon: `${import.meta.env.BASE_URL}assets/icons/icon-focus-target.svg`,
    title: "Visión",
    paragraphs: [
      "Ser líderes en la comercialización de Sistemas de Seguridad Electrónica con innovación y desarrollo tecnológico con presencia Nacional e Internacional.",
    ],
  },
];

export const values = [
  "Confianza",
  "Calidad",
  "Respeto",
  "Empatía",
  "Responsabilidad",
  "Generosidad",
  "Compromiso",
  "Innovación",
];
