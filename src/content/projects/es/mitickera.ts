import mitickera0 from "../../../assets/images/projects/mitickera/mitickera-0.webp";
import mitickera1 from "../../../assets/images/projects/mitickera/mitickera-1.webp";
import mitickera2 from "../../../assets/images/projects/mitickera/mitickera-2.webp";
import mitickera3 from "../../../assets/images/projects/mitickera/mitickera-3.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "MiTickera",
  theme: "dark",
  tags: ["laravel", "tailwind", "postgresql", "livewire"],
  videoBorder: false,
  live: "https://www.mitickera.com/",
  description:
    "Plataforma SaaS integral para la gestión, venta de boletos y control de acceso a eventos masivos en tiempo real. Cuenta con módulos de pasarela de pagos, generación de entradas seguras y herramientas de analítica para organizadores.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: mitickera0,
        alt: "Selección de tipos de entrada para eventos",
        caption: "Selección de tipos de entrada para eventos",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: mitickera1,
        alt: "Pasarela de pagos y confirmación de compra segura",
        caption: "Pasarela de pagos y confirmación de compra segura",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: mitickera2,
        alt: "Panel de analítica en tiempo real para organizadores",
        caption: "Panel de analítica en tiempo real para organizadores",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: mitickera3,
        alt: "Módulo móvil de validación de entradas por código QR",
        caption: "Módulo móvil de validación de entradas por código QR",
      },
    },
  ],
} as const satisfies ProjectContent;
