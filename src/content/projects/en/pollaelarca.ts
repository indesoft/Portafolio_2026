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
    "A web platform for sports betting and entertainment based on parlays and sports sweepstakes (pollas). It features an automated system for processing results, real-time reward calculation, and an architecture optimized for high concurrency.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: pollaelarca0,
        alt: "Live matches panel and parlay builder",
        caption: "Live matches panel and parlay builder",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: pollaelarca1,
        alt: "Leaderboard and sports tournament rankings",
        caption: "Leaderboard and sports tournament rankings",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: pollaelarca2,
        alt: "Bet history and active parlays status",
        caption: "Bet history and active parlays status",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: pollaelarca3,
        alt: "Admin console and real-time results processing",
        caption: "Admin console and real-time results processing",
      },
    },
  ],
} as const satisfies ProjectContent;
