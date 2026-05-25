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
    "An institutional geospatial platform designed for the centralization, location, and real-time public consultation of judicial offices, circuits, and courts nationwide. It implements optimized geographical querying and a highly available interactive interface to enhance justice system transparency.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: mapajudicial0,
        alt: "Judicial offices geographical mapping and details",
        caption: "Judicial offices geographical mapping and details",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: mapajudicial1,
        alt: "Geographical coverage analytics dashboard",
        caption: "Geographical coverage analytics dashboard",
      },
    },
  ],
} as const satisfies ProjectContent;
