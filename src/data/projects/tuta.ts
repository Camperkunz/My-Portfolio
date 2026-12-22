import { Project } from "@/types/portfolio";

// Copy rule for this client: describe what was built, in neutral terms, and
// never comment on earlier work or its authors. Kinds of protection only: no
// admin structure or security parameters.
const tuta: Project = {
    id: "tuta-georgian-kitchen",
    title: "TUTA Family Georgian Cuisine — Online Restaurant Ordering Site",
    year: "2026",
    category: "Freelance",
    sector: "Food delivery · Online ordering",
    client: "TUTA Family Georgian Cuisine",
    location: "Ottawa, Canada",
    timeline: "3 weeks",
    platform: "PHP + MySQL",
    role: "Redesign, back-end & security",
    seo: {
        title: "Restaurant Website with Online Ordering",
        description:
            "Redesign and online ordering for TUTA, a Georgian family kitchen in Ottawa: menu, payments, order alerts and an admin panel the family runs.",
    },
    thumbnailImageUrl: "/tuta/tuta-cover.webp",
    imageUrl: "/tuta/tuta-cover.webp",
    shortDescription:
        "A complete ordering system for a Georgian family kitchen in Ottawa: a new design, online payments and an admin panel.",
    goal:
        "TUTA is a Ukrainian-Georgian family kitchen in Ottawa. The family asked for an admin panel. It grew into a whole ordering system with a design of its own.",
    brief:
        "In three weeks I reworked the front end, the back end, the payments and the panel that runs it all. Then I gave the site a new look.",
    challenge:
        "A restaurant website handles real orders and real money, every day. It has to make people hungry, take the payment safely and get the order to the kitchen. And the family has to run all of it from a phone, between cooking and deliveries.",
    approach: [
        {
            title: "A family kitchen you can feel from the first screen",
            body: "Wine red from the family's logo, a film of the Georgian mountains, Georgian script and hand-drawn details. The menu, the ordering steps, the family's story, real guest reviews and the delivery fees all live on one page.",
        },
        {
            title: "From a craving to a paid order",
            body: "47 dishes in tabs, each with a photo, a weight and a price. The cart shows how much is left to the order minimum, suggests a sauce or a salad, and adds everything up on a receipt. Then it's pickup or delivery, a day, a time slot and a card payment through Square.",
        },
        {
            title: "Dinner ordered from the couch",
            body: "Most people order from a phone, so every step was made for a small screen first: the menu tabs stay within reach, the cart is one tap away and the form asks only what the kitchen needs.",
        },
        {
            title: "One panel for the whole business",
            body: "The family asked for a way to edit the site. They got a place where they see all their orders and change every dish, price, photo, text, opening hour and day off, in plain words and from a phone.",
        },
        {
            title: "The kitchen hears about every order",
            body: "A paid order goes straight to the family's Telegram and inbox, and the customer gets a confirmation email with the TUTA logo.",
        },
        {
            title: "Security from the start",
            body: "Logins, forms, uploads and payments are protected, with automated checks on top to make sure it stays that way.",
        },
    ],
    outcome:
        "TUTA gets one system for the whole business: customers order and pay online from any phone, the kitchen hears about it straight away, and the family manages the menu, the orders and every page without a developer. And the site now looks like the family behind it: warm, Georgian and made by hand.",
    deepDive: [
        {
            title: "Modules instead of a framework",
            body: "The menu, prices and content live in MySQL. The PHP is split into modules for pricing, orders and payments, and the front end is plain JavaScript and CSS. No framework to keep up to date, and little to download on a phone.",
        },
        {
            title: "From the cart to the kitchen",
            body: "The server puts the order together from the database and requests a payment link from the Square API. Once the payment is confirmed, the family gets the order through the Telegram Bot API and by email, and the customer gets a confirmation. Each order sends its messages only once.",
        },
        {
            title: "Tested the way people order",
            body: "Playwright goes through the ordering flow on a local copy of the site. Another set of automated checks covers security and the admin panel.",
        },
    ],
    metrics: [
        { value: "52 → 100", label: "Google's speed score on mobile (Lighthouse)" },
        { value: "350+", label: "automated security and admin checks" },
        { value: "3 weeks", label: "for the code, the payments and the admin panel" },
    ],
    comparison: [
        {
            label: "Home page",
            before: {
                src: "/tuta/before-home.webp",
                alt: "The home page before: a mountain photo with text and buttons over it",
            },
            after: {
                src: "/tuta/new-home.webp",
                alt: "The new home page: the TUTA logo over wine-red mountains, the headline and the delivery hours",
            },
        },
        {
            label: "Menu",
            before: {
                src: "/tuta/before-menu.webp",
                alt: "The menu before: category tabs and product cards",
            },
            after: {
                src: "/tuta/new-menu.webp",
                alt: "The new menu: tabs, round dish photos, weights, prices and the order minimum",
            },
        },
        {
            label: "How to order",
            before: {
                src: "/tuta/before-how.webp",
                alt: "The ordering steps before: four numbered circles on white",
            },
            after: {
                src: "/tuta/new-how.webp",
                alt: "The new ordering steps on wine red: four steps and a reminder to order three days ahead",
            },
        },
        {
            label: "The family",
            before: {
                src: "/tuta/before-about.webp",
                alt: "The about section before: photo cards next to the family's story",
            },
            after: {
                src: "/tuta/new-about.webp",
                alt: "The new family section: the story of the name beside a mulberry tree and a TUTA seal",
            },
        },
        {
            label: "Reviews",
            before: {
                src: "/tuta/before-reviews.webp",
                alt: "The reviews before: six text cards with star ratings",
            },
            after: {
                src: "/tuta/new-reviews.webp",
                alt: "The new reviews: a carousel of real messages and photos from guests",
            },
        },
    ],
    gallery: [
        {
            src: "/tuta/tuta-cover.webp",
            alt: "TUTA on a computer and on a phone",
        },
        {
            src: "/tuta/scene-site.webp",
            alt: "The home page from top to bottom: the first screen, the menu, the ordering steps, the family and the reviews",
        },
        {
            src: "/tuta/scene-order.webp",
            alt: "The menu next to the order page with the receipt, pickup or delivery and the time slot",
        },
        {
            src: "/tuta/scene-phones.webp",
            alt: "Ordering on a phone: the home page, the menu and the order page",
        },
        {
            src: "/tuta/new-home.webp",
            alt: "The first screen: the TUTA logo over the mountains and the delivery hours",
        },
        {
            src: "/tuta/new-menu.webp",
            alt: "The menu with the family's favourite dishes",
        },
        {
            src: "/tuta/new-how.webp",
            alt: "How ordering works, in four steps",
        },
        {
            src: "/tuta/new-about.webp",
            alt: "The family's story and the mulberry tree TUTA is named after",
        },
        {
            src: "/tuta/new-reviews.webp",
            alt: "Kind words from guests: their messages and photos",
        },
        {
            src: "/tuta/new-contact.webp",
            alt: "Contacts, cooking hours and delivery fees by area",
        },
    ],
    techStack: ["PHP", "MySQL", "JavaScript", "CSS", "Square API"],
    liveUrl: "https://tuta-ottawa.com",
    featured: true,
};

export default tuta;
