import { Project } from "@/types/portfolio";

const advocacyCaot: Project = {
    id: "advocacy-caot",
    title: "CAOT — Advocacy Website",
    shortDescription:
        "A bold new design for the advocacy website of Canada's occupational therapists: home page, navigation and footer.",
    seo: {
        title: "Non-Profit Website Design: CAOT Advocacy",
        description:
            "A bold, accessible redesign of the advocacy website of Canada's occupational therapists, made in Figma: home page, navigation and footer.",
    },
    thumbnailImageUrl: "/advocacy/advocacy.webp",
    imageUrl: "/advocacy/advocacy.webp",
    year: "2025",
    category: "Work",
    sector: "Non-profit",
    client: "CAOT",
    platform: "Squarespace",
    timeline: "4-month co-op",
    role: "Web design & prototyping",
    goal:
        "CAOT is the national voice of occupational therapists in Canada. Its advocacy website had to sound like one: clear, confident and impossible to miss.",
    brief:
        "I redesigned it in Figma during my co-op: the home page, the navigation, the footer and the look that ties them together.",
    challenge:
        "Health policy is serious, and few people read policy papers for fun. The design had to make people stop, understand the issue and see what they can do about it. It also had to work in two languages and meet accessibility guidelines.",
    approach: [
        {
            title: "A voice you can't miss",
            body: "Black, yellow, a megaphone and the Parliament tower. I gave the whole page a bold look, because advocacy is about being noticed.",
        },
        {
            title: "From reading to taking action",
            body: "Every issue has a short summary and a next step right under it: “Let's change that”, “It's time to #AskforOT”. The long documents wait one click further.",
        },
        {
            title: "One look from the menu to the footer",
            body: "I redesigned the navigation and the footer too, so members, the public and partners can all find their way from any page.",
        },
        {
            title: "Clicking before coding",
            body: "I put together clickable mockups in Figma, so the team could try the structure and the flow while changes were still easy to make.",
        },
        {
            title: "Accessible from the first mockup",
            body: "Occupational therapists help people take part in everyday life, so their website should be usable for everyone. I planned contrast, headings and alt texts from the start.",
        },
    ],
    outcome:
        "The advocacy website is live, and parts of my design are still in it. CAOT has changed other parts since then, so the screens here show my version.",
    deepDive: [
        {
            title: "Code for the anniversary website",
            body: "The second website of my co-op was for CAOT's 100th anniversary. I wrote several of its sections in HTML, CSS and JavaScript on Squarespace, where the standard blocks weren't enough. The team finished the site after my contract ended.",
        },
        {
            title: "Room for French",
            body: "The same sentence usually runs longer in French than in English. I planned buttons, headings and the menu with that in mind, so the layout doesn't wrap or overflow when the language changes.",
        },
        {
            title: "Accessibility checks in Figma",
            body: "I checked colour contrast, heading order, keyboard navigation and alt texts against WCAG and CAOT's own guidelines at the design stage, when a fix takes minutes.",
        },
    ],
    metrics: [
        { value: "2", label: "CAOT websites I worked on in one co-op" },
        { value: "100 years", label: "of CAOT, the occasion for the second website, where I coded several sections" },
        { value: "4 months", label: "of design and code for a national association" },
    ],
    gallery: [
        {
            src: "/advocacy/advocacy.webp",
            alt: "The home page of the advocacy website",
        },
        {
            src: "/advocacy/scene-page.webp",
            alt: "The whole advocacy page: the first screen, ways to get involved, priorities and resources",
        },
        {
            src: "/advocacy/scene-navigation.webp",
            alt: "The redesigned navigation and footer",
        },
        {
            src: "/advocacy/scene-look.webp",
            alt: "Key advocacy priorities in black and yellow",
        },
        {
            src: "/advocacy/scene-action.webp",
            alt: "The Get involved section with a button under every issue",
        },
        {
            src: "/advocacy/scene-learn-more.webp",
            alt: "The Learn more section with a list of topics",
        },
    ],
    techStack: [
        "Figma",
        "Squarespace",
        "HTML",
        "CSS",
        "JavaScript",
    ],
    liveUrl: "https://www.otactionergo.ca/",
    featured: true,
};

export default advocacyCaot;
