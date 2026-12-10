import { Project } from "@/types/portfolio";

// Copy rule for this client: describe kinds of protection only. No admin
// structure, security parameters or specifics about the inherited site's gaps.
// The inherited site had no working admin: the panel is described as new.
const tuta: Project = {
    id: "tuta-georgian-kitchen",
    title: "TUTA Family Georgian Cuisine — Redesign & Rebuild",
    year: "2026",
    category: "Freelance",
    sector: "Food delivery · Online ordering",
    client: "TUTA Family Georgian Cuisine",
    location: "Ottawa, Canada",
    timeline: "3 weeks",
    platform: "PHP + MySQL",
    role: "Redesign, back-end & security",
    thumbnailImageUrl: "/tuta/cover.webp",
    imageUrl: "/tuta/cover.webp",
    shortDescription:
        "A new look and a rebuilt back end for a family restaurant's live ordering site, with an admin panel they run from their phone.",
    goal: "Give a family restaurant a site that looks like their food, takes payments safely, and doesn't need a developer for everyday changes.",
    brief:
        "Took over a live PHP ordering site built by someone else and reworked it in three weeks: a full redesign, a rebuilt checkout and payment flow, and a new admin panel.",
    challenge:
        "The inherited code was hard to maintain and extend, and the family had no way to manage orders, the menu or the site without outside help.",
    approach: [
        "Prices and payments are verified on the server before an order is accepted",
        "Logins, forms and uploads protected to current security standards",
        "A new admin panel for orders, the menu and every page of the site built on PHP and MySQL, with a mobile-first design",
        "A redesign built around Georgian motifs, landscape video and the family's own dishes",
    ],
    outcome:
        "The family runs orders, the menu and the whole website from their phone, and every payment is checked against the real price before the kitchen is notified.",
    deepDive: [
        {
            title: "Improve it, don't rewrite it",
            body: "The site was taking orders every day, so a rewrite in a new framework would have meant weeks without a safe way back. I kept PHP and MySQL, reworked the code in small steps and tested each one on a copy of the live site before it went out.",
        },
        {
            title: "The server sets the price",
            body: "The browser sends only dishes and quantities, never prices. The server rebuilds the order from the menu in the database, checks the order minimum and only then creates the Square payment. Square's confirmation is verified before the kitchen hears about the order.",
        },
        {
            title: "One order, one set of messages",
            body: "Every paid order reaches the family on Telegram and by email, and the customer gets a confirmation. Payment services can report the same payment more than once, so sending is guarded by a database lock: each order sends its messages exactly once.",
        },
        {
            title: "An admin for the owner, not a developer",
            body: "Texts, photos, opening hours, prices and menu tabs come from the database and are edited from a phone. A dish can sit in several menu tabs, tabs are reordered by drag and drop, removals can be undone, and errors are always shown in plain words.",
        },
        {
            title: "A faster first screen: 52 → 97",
            body: "The logo shows at once and is served in smaller sizes, the hero video is skipped on slow connections and Data Saver, analytics load only once the page is idle, and the font request and video posters were slimmed down.",
        },
        {
            title: "Checked before every release",
            body: "More than 330 automated checks run before each deploy: browser tests of ordering and the admin with Playwright, plus security checks, all against a local copy of the live site.",
        },
    ],
    metrics: [
        { value: "330+", label: "automated security and admin checks" },
        { value: "Full", label: "control of orders, the menu and site content" },
        { value: "52 → 97", label: "Lighthouse performance score on mobile" },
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
    // The live site is hidden for now: remove this to bring the links back.
    underDevelopment: true,
    featured: true,
};

export default tuta;
