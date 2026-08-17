export interface Testimonial {
  title: string;
  quote: string;
  author: string;
  avatar: string;
}

export const testimonials: Testimonial[] = [
  {
    title: "Por fin, tranquilidad por la noche",
    quote:
      "Desde que instalé los dispositivos de seguridad con Macroquil, siento una paz increíble. Saber que mi hogar está protegido las 24 horas me da la tranquilidad que siempre busqué.",
    author: "Jose R., cliente verificado",
    avatar: `${import.meta.env.BASE_URL}assets/testimonials/avatar-jose.png`,
  },
  {
    title: "Protección confiable para toda la familia",
    quote:
      "La seguridad que ofrece Macroquil es simplemente insuperable. Mi familia y yo nos sentimos mucho más seguros sabiendo que contamos con su tecnología avanzada.",
    author: "María L., usuaria satisfecha",
    avatar: `${import.meta.env.BASE_URL}assets/testimonials/avatar-maria.png`,
  },
  {
    title: "Tecnología que hace la diferencia",
    quote:
      "Los dispositivos son fáciles de instalar y manejar. Además, el servicio al cliente es excelente, siempre atentos y rápidos para resolver cualquier duda.",
    author: "Carlos M., cliente fiel",
    avatar: `${import.meta.env.BASE_URL}assets/testimonials/avatar-carlos.png`,
  },
  {
    title: "Un sistema de seguridad que realmente funciona",
    quote:
      "Desde que implementamos Macroquil en nuestra casa, hemos notado una gran diferencia en la prevención de incidentes. Es una inversión que vale totalmente la pena.",
    author: "Ana P., usuaria comprometida",
    avatar: `${import.meta.env.BASE_URL}assets/testimonials/avatar-ana.png`,
  },
  {
    title: "Instalación rápida y sin complicaciones",
    quote:
      "El equipo de Macroquil coordinó todo desde la cotización hasta la instalación en menos de una semana. Profesionales y muy organizados en cada etapa del proceso.",
    author: "Diego F., instalador certificado",
    avatar: `${import.meta.env.BASE_URL}assets/testimonials/avatar-jose.png`,
  },
  {
    title: "Soporte técnico que realmente responde",
    quote:
      "Cuando tuvimos una falla en el sistema, el soporte técnico nos atendió el mismo día. Esa rapidez de respuesta marca la diferencia frente a otros proveedores.",
    author: "Lucía T., administradora de edificio",
    avatar: `${import.meta.env.BASE_URL}assets/testimonials/avatar-maria.png`,
  },
  {
    title: "La mejor inversión para nuestra bodega",
    quote:
      "Desde que instalamos las cámaras y el control de acceso, redujimos notablemente los incidentes en la bodega. El retorno de la inversión fue evidente en pocos meses.",
    author: "Roberto S., gerente de operaciones",
    avatar: `${import.meta.env.BASE_URL}assets/testimonials/avatar-carlos.png`,
  },
  {
    title: "Cámaras con calidad de imagen excelente",
    quote:
      "La resolución y el alcance nocturno de las cámaras Hikvision superaron nuestras expectativas. Podemos identificar rostros y placas con total claridad.",
    author: "Patricia V., propietaria de negocio",
    avatar: `${import.meta.env.BASE_URL}assets/testimonials/avatar-ana.png`,
  },
];
