import type { Brand } from "../../types";
import ebs from "../../assets/brands/ebs.webp";
import fireliteAlarms from "../../assets/brands/firelite-alarms.webp";
import forza from "../../assets/brands/forza.webp";
import gateguard from "../../assets/brands/gateguard.webp";
import genesis from "../../assets/brands/genesis.webp";
import herta from "../../assets/brands/herta.webp";
import hid from "../../assets/brands/hid.webp";
import hikvision from "../../assets/brands/hikvision.webp";
import honeywell from "../../assets/brands/honeywell.webp";
import imou from "../../assets/brands/imou.webp";
import milestone from "../../assets/brands/milestone.webp";
import neuralLabs from "../../assets/brands/neural-labs.webp";
import resideo from "../../assets/brands/resideo.webp";
import riscoGroup from "../../assets/brands/risco-group.webp";
import rosslare from "../../assets/brands/rosslare.webp";
import secoLarm from "../../assets/brands/seco-larm.webp";
import silentKnight from "../../assets/brands/silent-knight.webp";
import systemSensor from "../../assets/brands/system-sensor.webp";
import vipertek from "../../assets/brands/vipertek.webp";
import westernDigital from "../../assets/brands/western-digital.webp";
import zkteco from "../../assets/brands/zkteco.webp";

// Logos entregados por el cliente (src/assets/brands/), procesados vía
// astro:assets (ver BrandCarousel.astro) para que se optimicen igual que
// el resto de las imágenes locales.
export const brands: Brand[] = [
  { id: "ebs", slug: "ebs", name: "EBS", logo: ebs },
  { id: "firelite-alarms", slug: "firelite-alarms", name: "Fire-Lite Alarms", logo: fireliteAlarms },
  { id: "forza", slug: "forza", name: "Forza", logo: forza },
  { id: "gateguard", slug: "gateguard", name: "GateGuard", logo: gateguard },
  { id: "genesis", slug: "genesis", name: "Genesis", logo: genesis },
  { id: "herta", slug: "herta", name: "Herta", logo: herta },
  { id: "hid", slug: "hid", name: "HID", logo: hid },
  { id: "hikvision", slug: "hikvision", name: "Hikvision", logo: hikvision },
  { id: "honeywell", slug: "honeywell", name: "Honeywell", logo: honeywell },
  { id: "imou", slug: "imou", name: "Imou", logo: imou },
  { id: "milestone", slug: "milestone", name: "Milestone", logo: milestone },
  { id: "neural-labs", slug: "neural-labs", name: "Neural Labs", logo: neuralLabs },
  { id: "resideo", slug: "resideo", name: "Resideo", logo: resideo },
  { id: "risco-group", slug: "risco-group", name: "RISCO Group", logo: riscoGroup },
  { id: "rosslare", slug: "rosslare", name: "Rosslare", logo: rosslare },
  { id: "seco-larm", slug: "seco-larm", name: "Seco-Larm", logo: secoLarm },
  { id: "silent-knight", slug: "silent-knight", name: "Silent Knight", logo: silentKnight },
  { id: "system-sensor", slug: "system-sensor", name: "System Sensor", logo: systemSensor },
  { id: "vipertek", slug: "vipertek", name: "Vipertek", logo: vipertek },
  { id: "western-digital", slug: "western-digital", name: "Western Digital", logo: westernDigital },
  { id: "zkteco", slug: "zkteco", name: "ZKTeco", logo: zkteco },
];
