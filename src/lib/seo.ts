import { projects } from "../data/projects";
import { personalInfo } from "../data/personalInfo";
import { splitProjectTitle } from "./projectTitle";
import { educations } from "../data/educationInfo";
import { CURRENCY, formatPrice, servicePackages } from "../data/services";

/**
 * Single source of truth for per-route SEO metadata.
 *
 * Used twice:
 *  - at runtime by `hooks/usePageMeta.ts` (client-side navigations), and
 *  - at build time by the Vite plugin in `vite.config.ts`, which writes static
 *    HTML shells for every route (`dist/projects/index.html`, `dist/services/index.html`,
 *    `dist/project/<id>/index.html`, `dist/404.html`) so crawlers that do not
 *    execute JavaScript still get the right title, description, canonical,
 *    Open Graph tags and structured data.
 *
 * Keep it dependency-free (no React, no `@/` aliases) so the build can bundle it.
 */

export const SITE_URL = "https://annanikiforova.vercel.app";
export const SITE_NAME = "Anna Nikiforova — Portfolio";
export const PERSON_NAME = personalInfo.name;

export const DEFAULT_TITLE = "Anna Nikiforova — Full-Stack Web Developer in Ottawa";
export const DEFAULT_DESCRIPTION =
  "Websites for small businesses in Ottawa and across Canada that look good, work well and come with an admin panel you run yourself. Full-stack developer.";

/** Search may show full-size images next to the result, not only small ones. */
const INDEXABLE = "index, follow, max-image-preview:large";

/** Every link preview in `public/og/` is a JPG of this size: not all apps show WebP. */
const OG_SIZE = { imageWidth: 1200, imageHeight: 630 };

/**
 * Link preview for a page. Vercel serves images as immutable for a year and
 * social networks cache them too, so a redrawn preview needs a new file name.
 */
const ogImage = (name: string, imageAlt: string) => ({
  image: `${SITE_URL}/og/${name}.jpg`,
  imageAlt,
  ...OG_SIZE,
});

const HOME_OG_IMAGE = ogImage("home", "Anna Nikiforova, full-stack developer in Ottawa");

export const absoluteUrl = (path: string) =>
  path.startsWith("http") ? path : `${SITE_URL}${path}`;

/** `/projects/` -> `/projects`, `/?x=1` -> `/`, keeps `/` as `/`. */
export function normalizePath(pathname: string): string {
  if (!pathname) return "/";
  const clean = pathname.split(/[?#]/)[0].replace(/\/+$/, "");
  if (!clean) return "/";
  return clean.startsWith("/") ? clean : `/${clean}`;
}

export interface RouteMeta {
  title: string;
  description: string;
  /** Empty string means "do not emit a canonical link" (404 page). */
  canonical: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  robots: string;
  ogType: "website" | "article";
  jsonLd: Record<string, unknown>;
}

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const personNode = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: PERSON_NAME,
  url: `${SITE_URL}/`,
  image: absoluteUrl(personalInfo.image),
  jobTitle: personalInfo.title,
  email: `mailto:${personalInfo.email}`,
  description: DEFAULT_DESCRIPTION,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Ottawa",
    addressRegion: "ON",
    addressCountry: "CA",
  },
  knowsAbout: [
    "React",
    "TypeScript",
    "JavaScript",
    "Next.js",
    "Tailwind CSS",
    "Shopify",
    "Full-Stack Development",
    "Node.js",
    "PHP",
    "MySQL",
    "Web Accessibility",
    "Web Performance",
  ],
  alumniOf: { "@type": "CollegeOrUniversity", name: educations[0].institution },
  sameAs: [personalInfo.github, personalInfo.linkedin],
};

const websiteNode = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: SITE_NAME,
  inLanguage: "en",
  publisher: { "@id": PERSON_ID },
};

/** Trims to a SERP-friendly length on a word boundary. */
function toDescription(text: string, max = 158): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 80 ? cut.slice(0, lastSpace) : cut).replace(/[,;:.-]$/, "")}…`;
}

const notFoundMeta = (): RouteMeta => ({
  title: "Page Not Found — Anna Nikiforova",
  description: "This page does not exist.",
  canonical: "",
  ...HOME_OG_IMAGE,
  robots: "noindex, follow",
  ogType: "website",
  jsonLd: { "@context": "https://schema.org", "@graph": [personNode, websiteNode] },
});

const homeMeta = (): RouteMeta => ({
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  canonical: `${SITE_URL}/`,
  ...HOME_OG_IMAGE,
  robots: INDEXABLE,
  ogType: "website",
  jsonLd: {
    "@context": "https://schema.org",
    "@graph": [
      personNode,
      websiteNode,
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#webpage`,
        url: `${SITE_URL}/`,
        name: DEFAULT_TITLE,
        description: DEFAULT_DESCRIPTION,
        inLanguage: "en",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": PERSON_ID },
        mainEntity: { "@id": PERSON_ID },
      },
    ],
  },
});

const projectsMeta = (): RouteMeta => {
  const url = `${SITE_URL}/projects`;
  return {
    title: "Website Projects in React, Next.js & Shopify — Anna Nikiforova",
    description:
      "Websites I designed and built for a restaurant, a fabric store, a wedding planner and national organizations: the task, the work and the results.",
    canonical: url,
    ...ogImage("projects", "Websites made by Anna Nikiforova"),
    robots: INDEXABLE,
    ogType: "website",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        personNode,
        websiteNode,
        {
          "@type": "CollectionPage",
          "@id": `${url}#page`,
          url,
          name: "Website Projects — Anna Nikiforova",
          description: "Websites and case studies by Anna Nikiforova.",
          isPartOf: { "@id": WEBSITE_ID },
          about: { "@id": PERSON_ID },
          hasPart: projects.map((project) => ({
            "@type": "CreativeWork",
            name: project.title,
            url: `${SITE_URL}/project/${project.id}`,
          })),
        },
      ],
    },
  };
};

const servicesMeta = (): RouteMeta => {
  const url = `${SITE_URL}/services`;
  const lowestPrice = Math.min(
    ...servicePackages.filter((pkg) => pkg.group === "website").map((pkg) => pkg.price.from),
  );
  const description =
    "Web design and development for small businesses in Ottawa and across Canada: landing pages, business sites and Shopify stores. Clear prices, online estimate.";
  return {
    title: `Web Design in Ottawa, Packages from ${formatPrice(lowestPrice)} | Anna Nikiforova`,
    description,
    canonical: url,
    ...ogImage("services", "Website development in Ottawa: packages and prices for small businesses"),
    robots: INDEXABLE,
    ogType: "website",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        personNode,
        websiteNode,
        {
          "@type": "Service",
          "@id": `${url}#service`,
          url,
          name: "Web design and development",
          description,
          serviceType: "Web design and development",
          provider: { "@id": PERSON_ID },
          areaServed: [
            { "@type": "City", name: "Ottawa" },
            { "@type": "Country", name: "Canada" },
          ],
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Packages",
            itemListElement: servicePackages.map((pkg) => ({
              "@type": "Offer",
              name: pkg.name,
              description: pkg.bestFor,
              priceSpecification: {
                "@type": "PriceSpecification",
                minPrice: pkg.price.from,
                ...(pkg.price.to === null ? {} : { maxPrice: pkg.price.to }),
                priceCurrency: CURRENCY,
              },
            })),
          },
        },
      ],
    },
  };
};

/** Unlisted page: anyone with the link can open it, but it stays out of search and the sitemap. */
const briefMeta = (): RouteMeta => ({
  title: "Website Brief — Anna Nikiforova",
  description: "A few questions about your business and your website. It takes about 6 minutes.",
  canonical: `${SITE_URL}/brief`,
  ...ogImage("brief", "Website brief by Anna Nikiforova"),
  robots: "noindex, nofollow",
  ogType: "website",
  jsonLd: { "@context": "https://schema.org", "@graph": [personNode, websiteNode] },
});

const projectMeta = (project: (typeof projects)[number]): RouteMeta => {
  const url = `${SITE_URL}/project/${project.id}`;
  const title = project.seo?.title ?? project.title;
  const description = project.seo?.description ?? project.shortDescription;
  return {
    title: `${title} | Anna Nikiforova`,
    description: toDescription(description),
    canonical: url,
    ...ogImage(project.id, `${title}, a project by Anna Nikiforova`),
    robots: INDEXABLE,
    ogType: "article",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        personNode,
        websiteNode,
        {
          "@type": "CreativeWork",
          "@id": `${url}#work`,
          url,
          name: title,
          headline: title,
          description,
          image: absoluteUrl(project.thumbnailImageUrl || project.imageUrl),
          inLanguage: "en",
          genre: project.category,
          keywords: project.techStack.join(", "),
          creator: { "@id": PERSON_ID },
          author: { "@id": PERSON_ID },
          isPartOf: { "@id": WEBSITE_ID },
          mainEntityOfPage: url,
        },
        // Same steps as the visible breadcrumbs on the project page.
        {
          "@type": "BreadcrumbList",
          "@id": `${url}#breadcrumbs`,
          itemListElement: [
            { name: "Home", item: `${SITE_URL}/` },
            { name: "Projects", item: `${SITE_URL}/projects` },
            { name: splitProjectTitle(project.title).name, item: url },
          ].map((step, index) => ({ "@type": "ListItem", position: index + 1, ...step })),
        },
      ],
    },
  };
};

export function getRouteMeta(pathname: string): RouteMeta {
  const path = normalizePath(pathname);

  if (path === "/") return homeMeta();
  if (path === "/projects") return projectsMeta();
  if (path === "/services") return servicesMeta();
  if (path === "/brief") return briefMeta();

  const match = /^\/project\/([^/]+)$/.exec(path);
  if (match) {
    const project = projects.find((entry) => entry.id === match[1]);
    if (project) return projectMeta(project);
  }

  return notFoundMeta();
}

export interface SeoRoute {
  path: string;
  meta: RouteMeta;
}

/** Every route that gets its own static HTML shell. The sitemap leaves out the noindex ones. */
export function getSeoRoutes(): SeoRoute[] {
  return [
    { path: "/", meta: homeMeta() },
    { path: "/projects", meta: projectsMeta() },
    { path: "/services", meta: servicesMeta() },
    { path: "/brief", meta: briefMeta() },
    ...projects.map((project) => ({
      path: `/project/${project.id}`,
      meta: projectMeta(project),
    })),
  ];
}

export const isIndexable = ({ meta }: SeoRoute) => !meta.robots.startsWith("noindex");

export const notFoundRoute: SeoRoute = { path: "/404", meta: notFoundMeta() };
