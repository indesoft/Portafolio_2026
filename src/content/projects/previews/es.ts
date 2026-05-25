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
    description: "Plataforma de apuestas deportivas",
  },
  {
    title: "MiTickera",
    slug: "mitickera",
    thumbnail: thumbnailMiTickera,
    description: "Venta de entradas y gestión de eventos",
  },
  {
    title: "TusolucionJuridica",
    slug: "tusolucionjuridica",
    thumbnail: thumbnailTusolucionJuridica,
    description: "Gestión y seguimiento de trámites legales",
  },
  {
    title: "Inteligencia de Negocios (BI) - Hitachi Vantara",
    slug: "hitachivantara",
    thumbnail: thumbnailHitachiVantara,
    description: "Desarrollo e implementación de Business Intelligence",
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
    description: "Plataforma geoespacial de sedes judiciales",
  },
] as const satisfies ProjectPreview[];
