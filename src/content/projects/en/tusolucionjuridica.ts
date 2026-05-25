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
    "An all-in-one SaaS platform oriented towards the management, automation, and tracking of legal procedures, cases, and consultations. Designed to optimize institutional response times and legal workflows through a secure, structured, and highly available environment.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: tusolucionjuridica0,
        alt: "Legal case details and tracking",
        caption: "Legal case details and tracking",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: tusolucionjuridica1,
        alt: "Automated legal document template generator",
        caption: "Automated legal document template generator",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: tusolucionjuridica2,
        alt: "Virtual legal consultation scheduling portal",
        caption: "Virtual legal consultation scheduling portal",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: tusolucionjuridica3,
        alt: "Analytics dashboard and response time indicators",
        caption: "Analytics dashboard and response time indicators",
      },
    },
  ],
} as const satisfies ProjectContent;
