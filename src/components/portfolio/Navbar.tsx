import { useEffect, useState, type CSSProperties } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Github, Linkedin } from "lucide-react";
import { personalInfo } from "@/data/personalInfo";
import { primaryNavLinks, navigateToSection, handleLogoClick } from "@/components/navigation";
import { cn } from "@/lib/utils";
import MobileMenu from "./MobileMenu";

/** Sparks around the "Projects" link: position on its edge (%), drift and size (px), delay (s). */
const CTA_SPARKS = [
    { left: 10, top: 0, x: -7, y: -12, size: 11, delay: 0 },
    { left: 46, top: 0, x: 3, y: -15, size: 8, delay: -1.1 },
    { left: 84, top: 0, x: 8, y: -11, size: 12, delay: -0.5 },
    { left: 100, top: 62, x: 12, y: 4, size: 8, delay: -1.5 },
    { left: 68, top: 100, x: 4, y: 12, size: 10, delay: -0.8 },
    { left: 22, top: 100, x: -5, y: 13, size: 8, delay: -0.2 },
];

/**
 * Shown while the parent `group` is hovered or focused. The layer itself fades,
 * so the sparks dissolve when the pointer leaves instead of being cut off.
 */
const CtaSparks = () => (
    <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:hidden"
    >
        {CTA_SPARKS.map(({ left, top, x, y, size, delay }) => (
            <svg
                key={`${left}-${top}`}
                viewBox="-10 -10 20 20"
                width={size}
                height={size}
                className="absolute animate-nav-spark text-star"
                style={
                    {
                        left: `calc(${left}% - ${size / 2}px)`,
                        top: `calc(${top}% - ${size / 2}px)`,
                        animationDelay: `${delay}s`,
                        "--spark-x": `${x}px`,
                        "--spark-y": `${y}px`,
                    } as CSSProperties
                }
            >
                <path d="M0,-10 Q2,-2 10,0 Q2,2 0,10 Q-2,2 -10,0 Q-2,-2 0,-10Z" fill="currentColor" />
            </svg>
        ))}
    </span>
);

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    // Accent-tinted rather than solid accent: the solid red belongs to the
    // persistent "Let's talk" action (ContactFab), so the nav CTA stays the
    // second-strongest element instead of competing with it.
    const ctaClassName =
        "group relative inline-flex min-h-11 shrink-0 whitespace-nowrap items-center justify-center rounded-lg border border-accent/30 bg-card/40 backdrop-blur-md px-5 py-2 text-base font-medium transition-all hover:shadow-lg hover:shadow-accent/10";
    // The underline is a drawn bar, because text-decoration cannot grow in.
    const linkClassName =
        "relative inline-block shrink-0 whitespace-nowrap py-2.5 text-base transition-colors duration-300 hover:text-foreground after:absolute after:inset-x-0 after:bottom-1.5 after:h-px after:origin-left after:scale-x-0 after:bg-[hsl(var(--accent-text))] after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100 motion-reduce:after:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 150);

        // Landing on /#contact from another page mounts the navbar already
        // scrolled, so read the position once instead of waiting for a scroll.
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });

        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const handleClick = (e: React.MouseEvent, href: string) => {
        e.preventDefault();
        navigateToSection(href, location.pathname, navigate);
    };

    const isActive = (href: string) => location.hash === href;

    return (
        <>
            <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:text-accent-foreground"
            >
                Skip to content
            </a>
            <nav
                aria-label="Primary"
                className={cn(
                    "fixed top-0 z-40 w-full transition-all duration-300",
                    // An open popup needs an opaque bar behind it, otherwise the
                    // card floats over hero copy with nothing separating them.
                    scrolled || menuOpen
                        ? "border-b bg-background/80 backdrop-blur-lg shadow-sm"
                        : "bg-transparent"
                )}
            >
                <div className="wrapper flex h-20 items-center justify-between gap-4">
                    <Link
                        to="/"
                        onClick={(e) => handleLogoClick(e, location, navigate)}
                        className="shrink-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    >
                        <img
                            src={personalInfo.logo}
                            alt="Anna Nikiforova, home"
                            width={100}
                            height={100}
                            loading="eager"
                            decoding="async"
                            className="h-11 w-11"
                        />
                    </Link>

                    <div className="flex items-center gap-4">
                        {/* Desktop navigation — native anchors keep hrefs crawlable; clicks stay SPA. */}
                        <ul className="hidden items-center gap-6 lg:flex">
                            {primaryNavLinks.map((link) => (
                                <li key={link.href}>
                                    {link.route ? (
                                        <Link
                                            to={link.href}
                                            aria-current={location.pathname === link.href ? "page" : undefined}
                                            className={cn(
                                                linkClassName,
                                                // The page you're on reads as such: brighter text plus a
                                                // same hairline the other links get on hover. Windows High
                                                // Contrast drops the drawn bar, so there a real
                                                // text-decoration takes over.
                                                location.pathname === link.href
                                                    ? "text-foreground after:scale-x-100 forced-colors:underline"
                                                    : "text-foreground/85"
                                            )}
                                        >
                                            {link.label}
                                        </Link>
                                    ) : (
                                        <a
                                            href={`/${link.href}`}
                                            onClick={(e) => handleClick(e, link.href)}
                                            aria-current={isActive(link.href) ? "location" : undefined}
                                            data-track={link.variant === "cta" ? "nav_cta" : undefined}
                                            data-track-label={link.variant === "cta" ? link.label : undefined}
                                            className={cn(
                                                link.variant === "cta" ? ctaClassName : linkClassName,
                                                link.variant !== "cta" &&
                                                (isActive(link.href) ? "text-foreground" : "text-foreground/85")
                                            )}
                                        >
                                            {link.label}
                                            {link.variant === "cta" && <CtaSparks />}
                                        </a>
                                    )}
                                </li>
                            ))}
                        </ul>

                        {/* Social links — desktop only: on mobile they live in the
                            popup, so the bar keeps just the logo and the burger. */}
                        <div className="-ml-2 -mr-3 hidden items-center lg:flex">
                            <a
                                href={personalInfo.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub"
                                className="grid size-11 place-items-center rounded-lg text-foreground/85 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                                <Github className="size-5" aria-hidden="true" />
                            </a>
                            <a
                                href={personalInfo.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                                className="grid size-11 place-items-center rounded-lg text-foreground/85 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                                <Linkedin className="size-5" aria-hidden="true" />
                            </a>
                        </div>

                        {/* Mobile navigation — a compact card anchored to the burger. */}
                        <MobileMenu open={menuOpen} onOpenChange={setMenuOpen} />
                    </div>
                </div>
            </nav>
        </>
    );
}