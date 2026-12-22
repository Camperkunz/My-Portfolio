import { Project } from "@/types/portfolio";

const cicanCampusLivingLabs: Project = {
    id: "cican-campus-living-labs",
    title: "CICan — Climate Projects Website",
    shortDescription:
        "Eight colleges sent in their climate projects. I turned all of it into one national report and one bilingual website.",
    seo: {
        title: "Bilingual Website for Climate Projects",
        description:
            "Climate projects from eight Canadian colleges, turned into one bilingual website and a national report for CICan: structure, design and front end.",
    },
    thumbnailImageUrl: "/cican/cover.webp",
    imageUrl: "/cican/overview.webp",
    year: "2026",
    category: "Work",
    sector: "Education",
    client: "CICan / Algonquin College",
    location: "Canada",
    timeline: "1 month",
    platform: "React + TypeScript",
    role: "Report, UI/UX & front-end development",
    goal:
        "Eight Canadian colleges ran climate projects with grants from CICan, the national association of colleges. Each one sent in its own photos, descriptions and results, and nothing matched.",
    brief:
        "At Algonquin College I turned that pile of material into two finished products: a PDF report and a public website.",
    challenge:
        "A forest, a set of murals, a food waste program and an energy campaign, all described in different ways. I had to find the story in each one, give them all the same structure and make the result clear to colleges, funders and the public, in English and in French.",
    approach: [
        {
            title: "From a pile of files to a national report",
            body: "I sorted everything the colleges sent, wrote and structured the text, and turned it into a 27-page report with the same clear layout for every project.",
        },
        {
            title: "Eight colleges, one website",
            body: "Then I designed and built a website around the report. All eight projects are on one page, and visitors can filter them by theme or province or search by college.",
        },
        {
            title: "Every project told the same way, in two languages",
            body: "The story, key figures, photos and plans for the future, always in the same order, in English and in French. That's how a forest and a set of murals can sit side by side.",
        },
    ],
    outcome:
        "Scattered files became a report and a public website that CICan can share with anyone. Eight local projects now read as one national story, and every college has a page of its own.",
    deepDive: [
        {
            title: "AI for the first draft",
            body: "I used Lovable to get a working React prototype quickly, on Tailwind CSS and shadcn/ui. Then I moved to the TypeScript code and worked on the themes and icons, sorting, the filter bar and the content. What the site says and how people explore it was my call.",
        },
        {
            title: "All content in one JSON file",
            body: "Each project is one entry with its English and French texts side by side, described by a TypeScript interface. Cards, project pages and filters read from it, so adding a project means adding an entry.",
        },
        {
            title: "Search in two languages",
            body: "i18next switches the interface without a reload, and search and sorting follow the active language. localeCompare puts accented French names in the right order, and an aria-live region tells screen readers how many projects were found.",
        },
    ],
    metrics: [
        { value: "8", label: "colleges brought together in one report and one website" },
        { value: "27 pages", label: "of a published report, with me as the author" },
        { value: "1 month", label: "to design and build the bilingual website" },
    ],
    gallery: [
        {
            src: "/cican/cover.webp",
            alt: "The website on a computer and on a phone",
        },
        {
            src: "/cican/scene-report.webp",
            alt: "Pages of the PDF report, from the cover to the college projects",
        },
        {
            src: "/cican/scene-projects.webp",
            alt: "The home page and the full list of eight projects",
        },
        {
            src: "/cican/scene-two-languages.webp",
            alt: "The page of one project in English and in French",
        },
        {
            src: "/cican/scene-design.webp",
            alt: "The first screen of the website with a red maple leaf",
        },
        {
            src: "/cican/scene-filter.webp",
            alt: "Projects filtered by the Green Buildings theme",
        },
        {
            src: "/cican/scene-college.webp",
            alt: "The page of Algonquin College's mural project with its key figures",
        },
        {
            src: "/cican/scene-languages.webp",
            alt: "The same page in English and in French",
        },
        {
            src: "/cican/overview.webp",
            alt: "The home page",
        },
        {
            src: "/cican/problem.webp",
            alt: "A short story about the program",
        },
        {
            src: "/cican/solution.webp",
            alt: "The list of projects",
        },
    ],
    techStack: ["React", "TypeScript", "Tailwind CSS", "i18next", "Lovable", "AWS"],
    liveUrl: "https://humansofimpact.ca/",
    githubUrl: "https://github.com/Camperkunz/CICan-Showcase-Website",
    featured: true,
};

export default cicanCampusLivingLabs;
