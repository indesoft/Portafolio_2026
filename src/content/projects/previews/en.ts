import thumbnailMiTickera from "../../../assets/thumbnails/mitickera.webp";
import thumbnailTusolucionJuridica from "../../../assets/thumbnails/tusolucionjuridica.webp";
//import thumbnailParticles from "../../../assets/thumbnails/particles.webp";
import thumbnailMapaJudicial from "../../../assets/thumbnails/mapajudicial.webp";
import thumbnailHitachiVantara from "../../../assets/thumbnails/hitachivantara.webp";
import thumbnailPollaElArca from "../../../assets/thumbnails/pollaelarca.webp";

import type { ProjectPreview } from "../../types";

export default [
  {
    title: "Polla el Arca",
    slug: "pollaelarca",
    thumbnail: thumbnailPollaElArca,
    description: "Sports betting platform",
  },
  {
    title: "MiTickera",
    slug: "mitickera",
    thumbnail: thumbnailMiTickera,
    description: "Ticket sales and event management",
  },
  {
    title: "TusolucionJuridica",
    slug: "tusolucionjuridica",
    thumbnail: thumbnailTusolucionJuridica,
    description: "Legal document management and tracking",
  },
  {
    title: "Business Intelligence (BI) - Hitachi Vantara",
    slug: "hitachivantara",
    thumbnail: thumbnailHitachiVantara,
    description: "Development and implementation of Business Intelligence",
  },
  /**  {
    title: "Partículas WebGL",
    slug: "particles",
    thumbnail: thumbnailParticles,
    description: "Partículas 3D dinámicas",
  }, */
  {
    title: "Mapa Judicial Venezolano",
    slug: "mapajudicial",
    thumbnail: thumbnailMapaJudicial,
    description: "Geospatial platform for judicial offices",
  },
] as const satisfies ProjectPreview[];
