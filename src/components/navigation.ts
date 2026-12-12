import type { MouseEvent as ReactMouseEvent } from "react";
import type { NavigateFunction } from "react-router-dom";

// h-20 = 5rem = 80px — must match the navbar height in Navbar.tsx
export const NAVBAR_HEIGHT = 80;

export type NavLink = {
    label: string;
    href: string;
    variant?: "cta";
    /** A real route (rendered as a router <Link>) instead of a homepage #section. */
    route?: true;
};

// Full section list — shared by the footer, which keeps every anchor
// so each section stays one crawlable link away from any page.
export const navLinks: NavLink[] = [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
    { label: "Projects", href: "#projects", variant: "cta" }
];

/**
 * Primary navigation: the desktop row in the navbar and the mobile popup.
 *
 * Five items only: every extra link makes the header harder to scan. Education
 * is part of the About section and skills are a decorative strip above
 * Experience, so neither has a link of its own. Services is the one route in the list:
 * it leads clients who want a website to the packages and the project brief.
 *
 * The `cta` item renders last and carries the only accent treatment in the nav
 * ("see the work"). It is intentionally *not* a solid accent button: the solid
 * accent belongs to the persistent Let's talk action (ContactFab), so the two
 * never compete for the same click.
 */
export const primaryNavLinks: NavLink[] = [
    { label: "About", href: "#about" },
    { label: "Services", href: "/services", route: true },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
    { label: "Projects", href: "#projects", variant: "cta" }
];

/**
 * The global `html { scroll-behavior: smooth }` ignores reduced-motion
 * preferences (and "auto" falls back to it), so explicit scrolls ask here.
 */
const scrollBehavior = (): ScrollBehavior =>
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";

/**
 * Smoothly scroll to a section, accounting for the fixed navbar.
 * Uses getElementById so any hash is safe (no invalid-selector throws).
 */
export const scrollToSection = (hash: string) => {
    const id = hash.replace(/^#/, "");
    if (!id) return;

    const element = document.getElementById(id);
    if (!element) return;

    const offsetPosition =
        element.getBoundingClientRect().top + window.scrollY - NAVBAR_HEIGHT;

    window.scrollTo({
        top: offsetPosition,
        behavior: scrollBehavior(),
    });
};

/**
 * Smoothly scroll back to the top of the current page.
 */
export const scrollToTop = () => {
    window.scrollTo({
        top: 0,
        behavior: scrollBehavior(),
    });
};

/**
 * Click handler for the site logo, which always leads home.
 * - On any other page the router navigates home as usual.
 * - On the homepage there is nothing to navigate to, so scroll back to the
 *   top instead (dropping any #section hash so active-link state resets).
 */
export const handleLogoClick = (
    e: ReactMouseEvent,
    location: { pathname: string; hash: string },
    navigate: NavigateFunction
) => {
    // Let modifier/middle clicks open a new tab as usual.
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (location.pathname !== "/") return;

    e.preventDefault();
    if (location.hash) navigate("/", { replace: true });
    scrollToTop();
};

/**
 * Navigate to a section of the homepage from anywhere on the site.
 * - On the homepage: smooth-scroll directly (SPA).
 * - On another page that opts in with its own section of that id, marked
 *   `data-page-section` (the brief on /services is `#contact`): scroll to it
 *   there instead of leaving the page. The marker keeps an accidental id
 *   match elsewhere from hijacking the homepage links.
 * - On any other page: client-side navigate home, then Layout scrolls
 *   to the hash once the homepage is mounted.
 */
export const navigateToSection = (
    href: string,
    currentPathname: string,
    navigate: NavigateFunction
) => {
    const id = href.replace(/^#/, "");
    const localSection = id ? document.getElementById(id)?.hasAttribute("data-page-section") : false;
    if (currentPathname !== "/" && !localSection) {
        navigate(`/${href}`);
        return;
    }

    scrollToSection(href);
};
