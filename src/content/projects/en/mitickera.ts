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
    "An all-in-one SaaS platform for managing, selling tickets, and controlling access to mass events in real-time. It features payment gateway integrations, secure ticket generation, and analytics tools for event organizers.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: mitickera0,
        alt: "Ticket type selection for events",
        caption: "Ticket type selection for events",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: mitickera1,
        alt: "Payment gateway and secure checkout validation",
        caption: "Payment gateway and secure checkout validation",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: mitickera2,
        alt: "Real-time analytics dashboard for event organizers",
        caption: "Real-time analytics dashboard for event organizers",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: mitickera3,
        alt: "Mobile scanner module for QR code ticket validation",
        caption: "Mobile scanner module for QR code ticket validation",
      },
    },
  ],
} as const satisfies ProjectContent;
