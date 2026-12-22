import { Project } from "@/types/portfolio";

const uniqueEcommerce: Project = {
    id: "unique-ecommerce",
    title: "Unique Fabric Panels — Online Fabric Store",
    shortDescription:
        "A new Shopify store for a fabric shop, designed and built from scratch: 500+ products, 74% more visits and 42% more orders.",
    seo: {
        title: "Custom Shopify Store for a Fabric Shop",
        description:
            "Unique Fabric Panels: a custom Shopify store designed and built from scratch. 500+ products in order, 74% more visits and 42% more orders.",
    },
    thumbnailImageUrl: "/unique/home.webp",
    imageUrl: "/unique/home.webp",
    year: "2025",
    category: "Work",
    sector: "Retail · Fabrics",
    client: "Unique Fabric Panels",
    platform: "Shopify",
    role: "Design & Shopify development",
    goal:
        "Unique sells fabric panels for quilts and nursery decor. The old website was outdated, awkward to use and did nothing to show it.",
    brief:
        "I rebuilt the store from scratch: the design, the custom Shopify theme, the whole catalogue and the admin behind it.",
    challenge:
        "This was a working business, not an empty shop. Hundreds of products were already online, with uneven photos, descriptions and tags, and shoppers had to dig through them to find the right print. I had to turn all of that into a store that looks like a brand, is easy to buy from and is easy to run.",
    approach: [
        {
            title: "A whole new store, from the first screen to the last",
            body: "I designed and built it from scratch on Shopify: the home page, collections, product pages, menu, search and cart. Everything works as one store and looks like one brand.",
        },
        {
            title: "The whole catalogue, put in order",
            body: "I went through the products and updated photos, titles, descriptions, tags and sizes, then sorted them into collections. The admin follows the same order, so new fabrics have an obvious place to go.",
        },
        {
            title: "Made to be bought from a phone",
            body: "From a collection to a fabric to the checkout button, every step was designed for a small screen.",
        },
        {
            title: "A search that shows the fabric",
            body: "Photos and prices appear while you type, so a print can be found and opened in seconds.",
        },
        {
            title: "A reason to add one more",
            body: "The cart shows how close the order is to free shipping, in whatever currency the customer shops in.",
        },
        {
            title: "Ready for Google",
            body: "Products and collections got clear titles, descriptions and headings, so a search for a particular print can lead straight to it.",
        },
    ],
    outcome:
        "Unique went from an outdated website to a store that brings in more visitors and more orders. The full range is in one place, easy to browse for customers and easy to update for the owner.",
    deepDive: [
        {
            title: "One system for the whole catalogue",
            body: "Sizes, themes and occasions are written the same way on every product. The collections and the shop menu follow the same logic, so a fabric's place in the store is clear from its product page.",
        },
        {
            title: "Free shipping in any currency",
            body: "The threshold is set once, in the store's base currency. A custom element in vanilla JavaScript converts it at Shopify's current rate and formats it with Intl.NumberFormat, so the amount in the cart matches the prices around it.",
        },
        {
            title: "Custom code in its own files",
            body: "The announcement bar, news bar, shop menu, header search, cart drawer and shipping bar are written in Liquid, CSS and JavaScript. Their assets sit next to the theme's files under separate names, so it's easy to see what is Shopify's and what is mine.",
        },
    ],
    metrics: [
        { value: "+74%", label: "store visits in the first three months after launch (Shopify analytics)" },
        { value: "+42%", label: "more orders (Shopify analytics)" },
        { value: "500+", label: "products updated, tagged and sorted" },
    ],
    gallery: [
        {
            src: "/unique/home.webp",
            alt: "Home page of the store",
        },
        {
            src: "/unique/scene-store.webp",
            alt: "The home page from top to bottom: banner, collections, fabrics and products",
        },
        {
            src: "/unique/scene-catalogue.webp",
            alt: "The product catalogue next to the page with all collections",
        },
        {
            src: "/unique/scene-phone.webp",
            alt: "Shopping on a phone: a collection, a fabric and the cart",
        },
        {
            src: "/unique/scene-menu.webp",
            alt: "The shop menu, sorted by quilt size, collection and occasion",
        },
        {
            src: "/unique/scene-cart.webp",
            alt: "The cart with a bar that shows how much is left until free shipping",
        },
        {
            src: "/unique/scene-search.webp",
            alt: "Search suggestions with fabrics, photos and prices for the word safari",
        },
        {
            src: "/unique/scene-mobile.webp",
            alt: "The shop on phones: home page, collection and product",
        },
        {
            src: "/unique/home-collections.webp",
            alt: "Main collections on the home page",
        },
        {
            src: "/unique/home-coordinating.webp",
            alt: "Coordinating fabrics on the home page",
        },
        {
            src: "/unique/home-products.webp",
            alt: "Custom orders and all products",
        },
    ],
    techStack: ["Shopify", "Liquid", "JavaScript", "CSS", "Figma"],
    liveUrl: "https://uniquefabricpanels.com/",
    featured: true,
};

export default uniqueEcommerce;
