/**
 * Which logo and screenshots each case study puts forward. Every case uses the
 * same colours: the client's own come only from their screenshots.
 */
export interface ProjectLook {
  /** Client logo for the facts column, shown as a white silhouette. */
  logo?: string;
  /** Screenshots that show a step of "What I did", by the step's index. */
  shots: Record<number, string>;
}

const DEFAULT_LOOK: ProjectLook = { shots: {} };

const looks: Record<string, ProjectLook> = {
  "unique-ecommerce": {
    logo: "/logos/unique-logo.png",
    shots: {
      0: "/unique/scene-store.webp",
      1: "/unique/scene-catalogue.webp",
      2: "/unique/scene-phone.webp",
    },
  },
  "diana-wedding": {
    logo: "/logos/diana-voloshina-logo.webp",
    shots: {
      0: "/diana-wedding/scene-site.webp",
      1: "/diana-wedding/scene-weddings.webp",
      2: "/diana-wedding/scene-pages.webp",
    },
  },
  "tuta-georgian-kitchen": {
    logo: "/logos/tuta-logo-white.webp",
    shots: {
      0: "/tuta/scene-site.webp",
      1: "/tuta/scene-order.webp",
      2: "/tuta/scene-phones.webp",
    },
  },
  "find-your-spot": {
    shots: {
      0: "/find-your-spot/scene-questions.webp",
      1: "/find-your-spot/scene-deck.webp",
      2: "/find-your-spot/scene-saved.webp",
    },
  },
  "cican-campus-living-labs": {
    logo: "/logos/cican-logo.webp",
    shots: {
      0: "/cican/scene-report.webp",
      1: "/cican/scene-projects.webp",
      2: "/cican/scene-two-languages.webp",
    },
  },
  "advocacy-caot": {
    logo: "/logos/caot-logo.svg",
    shots: {
      0: "/advocacy/scene-page.webp",
      1: "/advocacy/scene-action.webp",
      2: "/advocacy/scene-navigation.webp",
    },
  },
  portfolio: {
    shots: {
      0: "/portfolio/scene-north-star.webp",
      1: "/portfolio/scene-estimate.webp",
      2: "/portfolio/scene-skills.webp",
    },
  },
};

export const getProjectLook = (id: string): ProjectLook => looks[id] ?? DEFAULT_LOOK;
