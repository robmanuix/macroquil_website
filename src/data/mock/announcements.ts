export interface Announcement {
  icon: string;
  text: string;
}

export const announcements: Announcement[] = [
  {
    icon: `${import.meta.env.BASE_URL}assets/icons/icon-partnership.svg`,
    text: "Distribuidores oficiales de marcas líderes",
  },
  {
    icon: `${import.meta.env.BASE_URL}assets/icons/icon-security-blindaje.svg`,
    text: "+25 años protegiendo hogares y empresas",
  },
  {
    icon: `${import.meta.env.BASE_URL}assets/icons/icon-users.svg`,
    text: "Asesoría técnica y cotización en 24h",
  },
];
