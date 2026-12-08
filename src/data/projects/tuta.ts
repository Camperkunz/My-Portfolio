import { Project } from "@/types/portfolio";

// Copy rule for this client: describe kinds of protection only. No admin
// structure, security parameters or specifics about the inherited site's gaps.
// The inherited site had no working admin: the panel is described as new.
const tuta: Project = {
    id: "tuta-georgian-kitchen",
    title: "TUTA Family Georgian Cuisine — Redesign & Secure Rebuild",
    shortDescription:
        "A redesign and security rebuild of a live ordering site: server-side pricing, verified payments and an admin panel built from scratch.",
    thumbnailImageUrl: "/tuta/cover.webp",
    imageUrl: "/tuta/cover.webp",
    year: "2026",
    category: "Freelance",
    sector: "Food delivery · Online ordering",
    client: "TUTA Family Georgian Cuisine",
    location: "Ottawa, Canada",
    timeline: "3 weeks",
    platform: "PHP + MySQL",
    role: "Redesign, back-end & security",
    goal: "Take over a live ordering site built by someone else, close its security gaps, and give the family a site they can run themselves.",
    brief:
        "A rework of an inherited PHP site: a new design, a hardened checkout and payment flow, and an admin panel built from scratch.",
    challenge:
        "The inherited code mixed everything into a few huge files, left checkout and payments under-protected, and gave the family no real way to manage orders, the menu or the site.",
    approach: [
        "Moved pricing server-side and verified every Square payment webhook",
        "Hardened logins, sessions, forms, uploads and security headers",
        "Built an admin from scratch for orders, the menu and site content",
        "Redesigned the site with Georgian motifs, video and real dishes",
        "Covered it with 330+ automated checks, including attack simulations",
    ],
    outcome:
        "The family runs orders, the menu and the whole website from their phone, and every payment is checked against the real price before the kitchen is notified.",
    metrics: [
        { value: "330+", label: "automated security and admin checks" },
        { value: "70", label: "commits reworking inherited code" },
        { value: "100%", label: "of orders priced on the server" },
    ],
    comparison: [
        {
            label: "Home page",
            before: {
                src: "/tuta/before-home.webp",
                alt: "The inherited home page: a dimmed mountain video behind plain text and buttons",
            },
            after: {
                src: "/tuta/after-home.webp",
                alt: "The redesigned home page with a full-screen Georgian landscape video and the TUTA logo",
            },
        },
        {
            label: "About",
            before: {
                src: "/tuta/before-about.webp",
                alt: "The inherited about section: tilted photo cards next to a long block of text",
            },
            after: {
                src: "/tuta/after-about.webp",
                alt: "The new about section: the family story beside a photo collage and a TUTA seal",
            },
        },
        {
            label: "How to order",
            before: {
                src: "/tuta/before-how.webp",
                alt: "The inherited ordering steps: four numbered circles on a plain white page",
            },
            after: {
                src: "/tuta/after-how.webp",
                alt: "The new ordering steps on wine red with illustrations, delivery and pickup hours",
            },
        },
        {
            label: "Menu",
            before: {
                src: "/tuta/before-menu.webp",
                alt: "The inherited menu with generic tabs and plain product cards",
            },
            after: {
                src: "/tuta/after-menu.webp",
                alt: "The redesigned menu with featured dishes, category tabs and the order minimum",
            },
        },
        {
            label: "Reviews",
            before: {
                src: "/tuta/before-reviews.webp",
                alt: "The inherited reviews: six text-only testimonial cards with star ratings",
            },
            after: {
                src: "/tuta/after-reviews.webp",
                alt: "The new reviews: a carousel of real customer messages and food photos",
            },
        },
    ],
    gallery: [
        {
            src: "/tuta/after-home.webp",
            alt: "The new home page: a Georgian landscape video under the TUTA logo",
        },
        {
            src: "/tuta/after-about.webp",
            alt: "About the family: their story, a photo collage and the TUTA seal",
        },
        {
            src: "/tuta/after-how.webp",
            alt: "How ordering works, in four illustrated steps with delivery and pickup hours",
        },
        {
            src: "/tuta/menu-khachapuri.webp",
            alt: "The khachapuri category of the new menu with photos, weights and prices",
        },
        {
            src: "/tuta/reviews.webp",
            alt: "Live customer reviews: real messages and photos of delivered dishes",
        },
        {
            src: "/tuta/cart.webp",
            alt: "Cart with a minimum-order progress bar and a receipt priced on the server",
        },
        {
            src: "/tuta/mobile.webp",
            alt: "The new site on phones: hero, menu and the ordering steps",
        },
    ],
    techStack: ["PHP", "MySQL", "JavaScript", "CSS", "Square API"],
    liveUrl: "https://tuta-ottawa.com",
    featured: true,
};

export default tuta;
