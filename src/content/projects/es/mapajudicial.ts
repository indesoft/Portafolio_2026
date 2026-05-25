import mapajudicial0 from "../../../assets/images/projects/mapajudicial/mapajudicial-0.webp";
import mapajudicial1 from "../../../assets/images/projects/mapajudicial/mapajudicial-1.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "Mapa Judicial Venezolano",
  theme: "dark",
  tags: ["laravel", "postgis", "tailwind", "georeferencing"],
  videoBorder: false,
  live: "https://mapajudicial.tsj.gob.ve/",
  description:
    "Plataforma geoespacial e institucional diseñada para la centralización, ubicación y consulta pública en tiempo real de las sedes judiciales, circuitos y tribunales a nivel nacional. Implementa optimización de consultas geográficas y una interfaz interactiva de alta disponibilidad para la transparencia del sistema de justicia.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: mapajudicial0,
        alt: "Detalle y ubicación geográfica de tribunales",
        caption: "Detalle y ubicación geográfica de tribunales",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: mapajudicial1,
        alt: "Panel de analítica e indicadores de cobertura geográfica",
        caption: "Panel de analítica e indicadores de cobertura geográfica",
      },
    },
  ],
} as const satisfies ProjectContent;
