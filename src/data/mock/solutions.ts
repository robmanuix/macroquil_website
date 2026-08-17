export interface Solution {
  label: string;
  highlight: string;
  image: string;
}

export const solutions: Solution[] = [
  { label: "Seguridad para", highlight: "Hogares", image: `${import.meta.env.BASE_URL}assets/home/solution-hogares.png` },
  { label: "Seguridad para", highlight: "Empresas", image: `${import.meta.env.BASE_URL}assets/home/solution-empresas.png` },
  { label: "Seguridad para", highlight: "Industrias", image: `${import.meta.env.BASE_URL}assets/home/solution-industrias.png` },
  { label: "Proyectos a", highlight: "Medidas", image: `${import.meta.env.BASE_URL}assets/home/solution-proyectos.png` },
];
