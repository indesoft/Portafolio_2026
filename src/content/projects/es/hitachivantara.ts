import hitachivantara0 from "../../../assets/images/projects/hitachivantara/hitachivantara-0.webp";
import hitachivantara1 from "../../../assets/images/projects/hitachivantara/hitachivantara-1.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "Hitachi Vantara",
  theme: "dark",
  tags: ["bi", "postgresql", "etl", "data-architecture"],
  videoBorder: false,
  live: "https://www.hitachivantara.com/en-us/home",
  description:
    "Desarrollo e implementación de arquitecturas analíticas y soluciones de Business Intelligence orientadas a la optimización de procesos y toma de decisiones estratégicas. Enfoque en la integración de datos masivos (ETL), modelado predictivo y creación de tableros ejecutivos de alto rendimiento para la gestión de infraestructura de datos corporativa.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: hitachivantara0,
        alt: "Panel de control ejecutivo de Business Intelligence en Hitachi Vantara",
        caption: "Panel de control ejecutivo de Business Intelligence en Hitachi Vantara",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: hitachivantara1,
        alt: "Flujo de integración de datos ETL y procesamiento de datos masivos",
        caption: "Flujo de integración de datos ETL y procesamiento de datos masivos",
      },
    },
  ],
} as const satisfies ProjectContent;
