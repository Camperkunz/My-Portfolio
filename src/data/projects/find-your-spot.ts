import { Project } from "@/types/portfolio";

const findYourSpot: Project = {
    id: "find-your-spot",
    title: "Find Your Spot — Places to Go in Ottawa",
    shortDescription:
        "Three quick questions, then a deck of places to swipe through. An app for people who can't decide where to go in Ottawa.",
    seo: {
        title: "Web App for Finding Places in Ottawa",
        description:
            "Find Your Spot is a web app I designed and built: three quick questions, then a deck of 48 hand-picked places to go in Ottawa.",
    },
    thumbnailImageUrl: "/find-your-spot/thumbnail.webp",
    imageUrl: "/find-your-spot/overview.webp",
    year: "2026",
    category: "Personal",
    sector: "Local discovery",
    client: "Personal project",
    location: "Ottawa, Canada",
    platform: "React + Vite",
    role: "Design & front-end",
    goal:
        "“Where do we go?” “I don't know, what do you want to do?” I made an app that ends this conversation in a few taps.",
    brief:
        "A personal project from the idea to the live app: design, code and 48 places picked by hand.",
    challenge:
        "Lists of “50 best things to do” don't know that you have two hours, a dog and no energy for a museum. I wanted the opposite: an app that asks what your day looks like and answers with places that fit it.",
    approach: [
        {
            title: "Three questions instead of endless scrolling",
            body: "How much time you have, what the mood is and who's coming. That's all the app needs to know.",
        },
        {
            title: "48 places, one card at a time",
            body: "Each card has a photo, a reason to go, things to do and the distance from you. Save it, skip it or open the map.",
        },
        {
            title: "From “maybe” to on the way",
            body: "Saved places keep their distance and directions. Show the list to your friends and let them argue.",
        },
        {
            title: "The details that decide",
            body: "Each place shows parking, entry cost and wheelchair access. Bring kids or a dog, and the deck keeps only the spots that welcome them.",
        },
        {
            title: "A page for every place",
            body: "Each of the 48 places has a page of its own that can be shared with a friend or found on Google.",
        },
        {
            title: "Nothing to sign up for",
            body: "No account and no forms. Open the app, pick a place and go.",
        },
    ],
    outcome:
        "The app is live and free, with no sign-up. My family and I use it, and after I posted it on LinkedIn, people wrote that they'd found great places through it.",
    deepDive: [
        {
            title: "How the deck is built",
            body: "A plain JavaScript function filters and scores the places. One that's closed for the season, too far or not dog-friendly when you bring a dog never gets in. Mood only adds points: if fewer than five places match, similar ones are added and labelled as outside your vibe. Vitest covers the rules.",
        },
        {
            title: "Travel time without a maps API",
            body: "The haversine formula gives the straight-line distance between two points. The app adds 30% for real roads, then assumes city speed for the first 10 km and highway speed after that. It's an estimate, but it needs no API key, and exact directions are one tap away in Google Maps.",
        },
        {
            title: "Tests for the data",
            body: "Places live in a JSON file checked by a Zod schema: allowed tags, seasons, coordinates and the date of the last check. A typo like “lakes” instead of “lake” fails the tests. Each city is a separate file, and every place is prerendered into its own HTML page.",
        },
    ],
    metrics: [
        { value: "48", label: "places in and around Ottawa, each with a reason to go" },
        { value: "32", label: "of them with free entry" },
        { value: "3", label: "questions between “I don't know” and a plan" },
    ],
    gallery: [
        {
            src: "/find-your-spot/thumbnail.webp",
            alt: "Find Your Spot on phones",
        },
        {
            src: "/find-your-spot/scene-questions.webp",
            alt: "The start screen and the three questions",
        },
        {
            src: "/find-your-spot/scene-deck.webp",
            alt: "Three cards with places around Ottawa",
        },
        {
            src: "/find-your-spot/scene-saved.webp",
            alt: "A place card and the list of saved places",
        },
        {
            src: "/find-your-spot/overview.webp",
            alt: "The start screen on a computer and on a phone",
        },
        {
            src: "/find-your-spot/problem.webp",
            alt: "Choosing the time, the mood and the company",
        },
        {
            src: "/find-your-spot/solution.webp",
            alt: "A place card on a computer and on a phone",
        },
        {
            src: "/find-your-spot/results.webp",
            alt: "Saved places on a computer and on a phone",
        },
    ],
    techStack: ["React", "JavaScript", "Tailwind CSS", "Vite", "Zod"],
    liveUrl: "https://find-your-spot-ca.vercel.app/",
    githubUrl: "https://github.com/Camperkunz/Find-Your-Spot",
    featured: true,
};

export default findYourSpot;
