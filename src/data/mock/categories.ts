import type { Category } from "../../types";

export const categories: Category[] = [
  { id: "cctv", slug: "cctv", name: "CCTV (Videovigilancia)", icon: "camera" },
  { id: "incendio", slug: "deteccion-incendio", name: "Detección de Incendio", icon: "fire" },
  { id: "alarmas", slug: "alarmas", name: "Alarmas", icon: "bell" },
  { id: "control-acceso", slug: "control-acceso", name: "Control de Acceso", icon: "fingerprint" },
  { id: "perimetral", slug: "deteccion-perimetral", name: "Detección Perimetral", icon: "shield" },
  { id: "analiticas", slug: "analiticas", name: "Analíticas", icon: "chart" },
  { id: "redes", slug: "redes-cableado", name: "Redes y Cableado", icon: "network" },
  { id: "respaldo-energia", slug: "respaldo-energia", name: "Respaldo de Energía", icon: "battery" },
];
