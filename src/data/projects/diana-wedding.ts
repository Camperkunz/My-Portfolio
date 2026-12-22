import { Project } from "@/types/portfolio";

const dianaWedding: Project = {
    id: "diana-wedding",
    title: "Diana Voloshina — Wedding Planner Website",
    shortDescription:
        "A new website for a wedding planner, built from scratch: it opens 8 seconds faster on phones, and she edits every page herself.",
    seo: {
        title: "Wedding Planner Website Design in Ottawa",
        description:
            "A website for Ottawa wedding planner Diana Voloshina: design, code and an editing panel. It opens 8 seconds faster on phones than the old one.",
    },
    thumbnailImageUrl: "/diana-wedding/main.webp",
    imageUrl: "/diana-wedding/main.webp",
    year: "2026",
    category: "Freelance",
    sector: "Wedding services",
    client: "Diana Voloshina",
    location: "Ottawa, Canada",
    platform: "Next.js + Sanity",
    role: "Design & full-stack development",
    goal:
        "Couples trust a wedding planner with one of the biggest days of their lives, and the website is where that trust starts. Diana's old one was made in an outdated site builder and took far too long to open.",
    brief:
        "I replaced it with a new website built from scratch: the design, the code, the editing panel and the inquiry form.",
    challenge:
        "The site had to look as good as the weddings on it, carry full photo albums and still open fast on a phone. It also had to belong to Diana: every text, price and photo, changed by her, without a developer.",
    approach: [
        {
            title: "A website as beautiful as the weddings on it",
            body: "Warm colours, a lot of air and big photos on every page. When the pictures are this good, the design makes room for them.",
        },
        {
            title: "Every wedding gets its own story",
            body: "The portfolio opens into full albums, one for each couple. Photos load in parts and in the right size for each screen, so even a big wedding opens fast.",
        },
        {
            title: "Every page is hers to change",
            body: "Home, about, services, weddings, backstage videos, questions and contacts: I built an editing panel behind all of it. Diana changes texts, prices, photos and even the brand colours without a developer.",
        },
        {
            title: "A new album in one drag",
            body: "Diana drops in all the photos at once, drags them into order, and the first one becomes the cover.",
        },
        {
            title: "First messages with real details",
            body: "The inquiry form asks about guests, venue and service, so Diana can answer with something useful straight away.",
        },
        {
            title: "Easy to find in Ottawa",
            body: "Every page and album has its own title, description and place in the sitemap, so couples can find Diana through Google.",
        },
    ],
    outcome:
        "Diana has a website that matches the level of her work, and she runs it herself. Her clients have even messaged her to say how beautiful and easy to use it is.",
    deepDive: [
        {
            title: "Edits go live in seconds",
            body: "Pages are cached on Cloudflare's edge with Next.js incremental static regeneration. When Diana publishes in Sanity, a webhook reports what type of content changed and revalidateTag refreshes only the pages that use it.",
        },
        {
            title: "Albums load in parts",
            body: "The album editor is a custom React input for Sanity Studio with bulk upload and drag-and-drop sorting. On the site, a Server Action loads twelve photos at a time, and srcset picks the right size for each screen.",
        },
        {
            title: "Colours come from the CMS",
            body: "The palette, logo, menu and footer are Sanity documents, just like the texts. Next.js reads the colours on the server and turns them into CSS custom properties that Tailwind uses across the site.",
        },
    ],
    metrics: [
        { value: "+57", label: "points in Google's mobile speed score: from 37 on the old website to 94 (Lighthouse)" },
        { value: "−8 sec", label: "of loading time on phones, compared with the old website" },
        { value: "100", label: "out of 100 for accessibility, best practices and SEO" },
    ],
    gallery: [
        {
            src: "/diana-wedding/main.webp",
            alt: "The first screen of the website",
        },
        {
            src: "/diana-wedding/scene-site.webp",
            alt: "The home page from top to bottom: welcome, reviews, real weddings and the planning process",
        },
        {
            src: "/diana-wedding/scene-weddings.webp",
            alt: "The portfolio with six weddings and the album of Victoria and Gary",
        },
        {
            src: "/diana-wedding/scene-pages.webp",
            alt: "Four more pages: about Diana, services, backstage and common questions",
        },
        {
            src: "/diana-wedding/scene-home.webp",
            alt: "The home page on a computer and on a phone",
        },
        {
            src: "/diana-wedding/scene-album.webp",
            alt: "A wedding album with a photo grid",
        },
        {
            src: "/diana-wedding/scene-form.webp",
            alt: "The inquiry form, with questions about the event",
        },
        {
            src: "/diana-wedding/portfolio.webp",
            alt: "Real weddings in the portfolio",
        },
        {
            src: "/diana-wedding/services.webp",
            alt: "Service packages on the home page",
        },
        {
            src: "/diana-wedding/cta.webp",
            alt: "The closing section that invites couples to write",
        },
    ],
    techStack: ["Next.js", "TypeScript", "Sanity", "Tailwind CSS", "Cloudflare"],
    liveUrl: "https://dianavoloshina.com",
    githubUrl: "https://github.com/Camperkunz/Diana-Wedding-Planner",
    featured: true,
};

export default dianaWedding;
