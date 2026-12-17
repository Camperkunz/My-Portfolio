import { Project } from "@/types/portfolio";

const portfolio: Project = {
    id: "portfolio",
    title: "This Website — My Portfolio",
    shortDescription:
        "The site you're on. I designed it, wrote it and built it in React, and I was not an easy client.",
    seo: {
        title: "My Portfolio — How I Designed and Built It",
        description:
            "How I designed, wrote and built my own portfolio in React: a night sky from my logo, price estimates before the first call, and the code behind it.",
    },
    thumbnailImageUrl: "/portfolio/cover-2026.webp",
    imageUrl: "/portfolio/cover-2026.webp",
    year: "2026",
    category: "Personal",
    sector: "Design & engineering",
    client: "Personal project",
    location: "Ottawa, Canada",
    platform: "React + Vite",
    role: "Design, build & content",
    goal:
        "I wanted a portfolio where you can see how I work, whether you need a website or a developer for your team.",
    brief: "Design, texts and code are mine, down to the mountains in the footer.",
    challenge:
        "A business owner wants to see a price. A recruiter wants to see the code. Both have about a minute, and neither should feel they came to the wrong place.",
    approach: [
        {
            title: "A night sky instead of a template",
            body: "The mountains and the star come from my logo. The idea behind them: among many businesses, people should find yours.",
        },
        {
            title: "A price before the first call",
            body: "Choose a package and the estimate changes as you go. Nobody has to write to me just to find out what a website costs.",
        },
        {
            title: "Skills that light up by project",
            body: "Pick a project and see what it was built with. More fun than another wall of logos, and more honest too.",
        },
        {
            title: "The same order in every project",
            body: "How it started, what I did, what came out of it. The technical part comes after that, for those who want it.",
        },
        {
            title: "Fast, and usable without a mouse",
            body: "Pages load in parts, everything works from the keyboard, and the text stays readable on a dark background.",
        },
    ],
    outcome:
        "You're looking at it. If you got this far down the page, it's probably working.",
    deepDive: [
        {
            title: "Pages are ready before React",
            body: "At build time a Vite plugin renders every route to static HTML with React's server renderer and adds its own title, description and link preview image. Visitors and search engines see the content at once, then React hydrates it. A Vitest test fails on any mismatch.",
        },
        {
            title: "Checks behind the contact form",
            body: "Everything the browser checks is checked again in a serverless function on Vercel. The estimate is recalculated there from the real price list, so nobody can send me an order for a $1 website. Cloudflare Turnstile filters out spam, and Resend delivers the email.",
        },
        {
            title: "One file per project",
            body: "Texts, images and numbers for each project live in one typed TypeScript file. The page, the cards, the JSON-LD and the sitemap are generated from it. Tests make sure every image exists and has known dimensions, so the layout doesn't jump while loading.",
        },
    ],
    metrics: [
        { value: "100+", label: "automated tests" },
        { value: "WCAG AA", label: "contrast, even with colours this dark" },
        { value: "0", label: "templates used" },
    ],
    gallery: [
        {
            src: "/portfolio/cover-2026.webp",
            alt: "The home page",
        },
        {
            src: "/portfolio/scene-north-star.webp",
            alt: "The home page, a project page and the footer on a phone",
        },
        {
            src: "/portfolio/scene-estimate.webp",
            alt: "The project brief with a live price estimate",
        },
        {
            src: "/portfolio/scene-skills.webp",
            alt: "The list of skills with one project's tools lit up",
        },
        {
            src: "/portfolio/projects-grid.webp",
            alt: "Projects on the home page",
        },
        {
            src: "/portfolio/case-page.webp",
            alt: "The first screen of a project page",
        },
    ],
    techStack: ["React", "TypeScript", "Tailwind CSS", "Vite", "Vitest", "Vercel"],
    githubUrl: "https://github.com/Camperkunz/My-Portfolio",
    featured: false,
};

export default portfolio;
