import tusolucionjuridica0 from "../../../assets/images/projects/tusolucionjuridica/tusolucionjuridica-0.webp";
import tusolucionjuridica1 from "../../../assets/images/projects/tusolucionjuridica/tusolucionjuridica-1.webp";
import tusolucionjuridica2 from "../../../assets/images/projects/tusolucionjuridica/tusolucionjuridica-2.webp";
import tusolucionjuridica3 from "../../../assets/images/projects/tusolucionjuridica/tusolucionjuridica-3.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "TusolucionJuridica",
  theme: "dark",
  tags: ["laravel", "livewire", "postgresql", "tailwind"],
  videoBorder: false,
  live: "https://app.tusolucionjuridicavzla.com/",
  description:
    "Plataforma SaaS integral orientada a la gestión, automatización y seguimiento de trámites, casos y asesorías legales. Diseñada para optimizar los tiempos de respuesta institucional y flujos de trabajo jurídico mediante un entorno seguro, estructurado y de alta disponibilidad.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: tusolucionjuridica0,
        alt: "Detalle y seguimiento del caso legal",
        caption: "Detalle y seguimiento del caso legal",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: tusolucionjuridica1,
        alt: "Generador automatizado de plantillas de documentos legales",
        caption: "Generador automatizado de plantillas de documentos legales",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: tusolucionjuridica2,
        alt: "Portal de programación de consultas legales virtuales",
        caption: "Portal de programación de consultas legales virtuales",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: tusolucionjuridica3,
        alt: "Panel de analítica e indicadores de tiempos de respuesta",
        caption: "Panel de analítica e indicadores de tiempos de respuesta",
      },
    },
  ],
} as const satisfies ProjectContent;
