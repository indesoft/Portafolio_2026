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
    "Development and implementation of analytical architectures and Business Intelligence solutions aimed at optimizing processes and strategic decision-making. Focus on big data integration (ETL), predictive modeling, and building high-performance executive dashboards for managing corporate data infrastructure.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: hitachivantara0,
        alt: "Business Intelligence executive dashboard at Hitachi Vantara",
        caption: "Business Intelligence executive dashboard at Hitachi Vantara",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: hitachivantara1,
        alt: "ETL data integration flow and massive data processing",
        caption: "ETL data integration flow and massive data processing",
      },
    },
  ],
} as const satisfies ProjectContent;
