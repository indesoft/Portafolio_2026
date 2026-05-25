import pollaelarca0 from "../../../assets/images/projects/pollaelarca/pollaelarca-0.webp";
import pollaelarca1 from "../../../assets/images/projects/pollaelarca/pollaelarca-1.webp";
import pollaelarca2 from "../../../assets/images/projects/pollaelarca/pollaelarca-2.webp";
import pollaelarca3 from "../../../assets/images/projects/pollaelarca/pollaelarca-3.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "Polla el Arca",
  theme: "dark",
  tags: ["laravel", "tailwind", "postgresql", "docker"],
  videoBorder: false,
  live: "https://pollaelarca.com/",
  description:
    "Plataforma web de apuestas y entretenimiento basada en parlay y pollas deportivas. Cuenta con un sistema automatizado para el procesamiento de resultados, cálculo de premiaciones en tiempo real y una arquitectura optimizada para alta concurrencia.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: pollaelarca0,
        alt: "Panel de partidos en vivo y constructor de parlay",
        caption: "Panel de partidos en vivo y constructor de parlay",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: pollaelarca1,
        alt: "Tabla de posiciones y clasificación de pollas deportivas",
        caption: "Tabla de posiciones y clasificación de pollas deportivas",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: pollaelarca2,
        alt: "Historial de apuestas y estado de parlays activos",
        caption: "Historial de apuestas y estado de parlays activos",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: pollaelarca3,
        alt: "Consola de administración y procesamiento de resultados en tiempo real",
        caption: "Consola de administración y procesamiento de resultados en tiempo real",
      },
    },
  ],
} as const satisfies ProjectContent;
