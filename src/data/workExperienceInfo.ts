import { Experience } from "@/types/portfolio";

export const experiences: Experience[] = [
    {
        company: "Algonquin College",
        role: "Web Developer & UX Designer",
        period: "Jan 2026 – Apr 2026",
        highlight: {
            value: "8",
            label: "Canadian colleges and their climate projects, in a report I wrote and a React website I built",
        },
        project: {
            id: "cican-campus-living-labs",
            logo: "/logos/cican-logo.webp",
            client: "CICan",
        },
        description: [
            "Designed and built a bilingual website in React and TypeScript in one month.",
            "Made the first prototype quickly with Lovable, then developed the filters, sorting and content in code.",
            "Deployed the website on AWS and maintained it.",
        ],
    },
    {
        company: "Unique",
        role: "Junior Web Developer",
        period: "Aug 2024 – Sep 2025",
        highlight: { value: "+74%", label: "store visits within 3 months of launch (Shopify analytics)" },
        project: {
            id: "unique-ecommerce",
            logo: "/logos/unique-logo.png",
            client: "Unique",
        },
        description: [
            "Designed, built and launched a complete Shopify store.",
            "Added custom features to the theme with Liquid, CSS and JavaScript: the shop menu, search, cart and free shipping bar.",
            "Set up SEO for products and collections, and made pages load faster.",
            "Updated 500+ products (photos, descriptions, tags, sizes) and sorted them into collections.",
        ],
    },
    {
        company: "The Canadian Association of Occupational Therapists",
        role: "Interactive Media Designer (Co-op)",
        period: "May 2025 – Aug 2025",
        highlight: { value: "2", label: "websites for CAOT: I designed one and worked on the code of the other" },
        project: {
            id: "advocacy-caot",
            logo: "/logos/caot-logo.svg",
            client: "CAOT",
        },
        description: [
            "Designed accessible pages and clickable prototypes in Figma, following WCAG and CAOT's own guidelines.",
            "Extended Squarespace templates with custom HTML, CSS and JavaScript.",
            "Improved interface components so pages are easier to read and use."
        ],
    },
];