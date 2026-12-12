import { ArrowUp, Github, Linkedin } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import FooterUfo from "./brand/FooterUfo";
import { personalInfo } from "@/data/personalInfo";
import {
    navLinks,
    navigateToSection,
    handleLogoClick,
    scrollToTop,
} from "@/components/navigation";

const linkClassName =
    "inline-flex min-h-11 items-center gap-1.5 text-base text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

/** Round, like the "Back to top" arrow below. */
const socialClassName =
    "flex h-11 w-11 items-center justify-center rounded-full bg-secondary text-foreground transition-colors duration-300 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background";

const RIDGES = [
    "right-[-8%] w-[95%] translate-y-[38%] -scale-x-100 opacity-40 sm:w-[60%]",
    "left-[-8%] w-[110%] translate-y-[38%] opacity-60 sm:w-[68%]",
];

export default function Footer() {
    const location = useLocation();
    const navigate = useNavigate();

    const handleClick = (e: React.MouseEvent, href: string) => {
        e.preventDefault();
        navigateToSection(href, location.pathname, navigate);
    };

    return (
        <footer className="relative overflow-hidden pb-12">
            {/* The page ends at the hero's own ridge, smaller and paler: the same
                cutout twice, the second one mirrored, carries it edge to edge. */}
            <div className="pointer-events-none relative h-[34vw] select-none sm:h-[22vw] lg:h-[17vw]" aria-hidden="true">
                {RIDGES.map((className) => (
                    <img
                        key={className}
                        src="/hero/ridge.webp"
                        alt=""
                        width={1660}
                        height={500}
                        loading="lazy"
                        decoding="async"
                        className={`absolute bottom-0 h-auto max-w-none ${className}`}
                    />
                ))}
            </div>
            <div className="wrapper relative pt-4">
                <div className="flex flex-col gap-x-10 gap-y-8 lg:flex-row lg:items-center">
                    <Link
                        to="/"
                        onClick={(e) => handleLogoClick(e, location, navigate)}
                        className="inline-block shrink-0 select-none self-start rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                        <img
                            src={personalInfo.logo}
                            alt="Anna Nikiforova, home"
                            width={100}
                            height={100}
                            loading="lazy"
                            decoding="async"
                            className="h-10 w-10"
                        />
                    </Link>

                    {/* Navigation: native anchors keep hrefs crawlable; clicks stay SPA. */}
                    <nav aria-label="Footer">
                        <ul className="flex flex-wrap gap-x-7 gap-y-1">
                            <li>
                                <Link to="/projects" className={linkClassName}>All projects</Link>
                            </li>
                            <li>
                                <Link to="/services" className={linkClassName}>Packages and prices</Link>
                            </li>
                            {/* "All projects" above covers the home page grid too. */}
                            {navLinks.filter((link) => link.variant !== "cta").map((link) => (
                                <li key={link.href}>
                                    <a
                                        href={`/${link.href}`}
                                        onClick={(e) => handleClick(e, link.href)}
                                        className={linkClassName}
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                            <li>
                                <a
                                    href={personalInfo.resume}
                                    target="_blank"
                                    rel="noopener"
                                    data-track="resume_click"
                                    data-track-label="footer"
                                    className={linkClassName}
                                >
                                    Résumé (PDF)
                                </a>
                            </li>
                        </ul>
                    </nav>

                    <div className="flex gap-3 lg:ml-auto">
                        <FooterUfo />
                        <a
                            href={personalInfo.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub"
                            className={socialClassName}
                        >
                            <Github className="h-4 w-4" aria-hidden="true" />
                        </a>
                        <a
                            href={personalInfo.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                            className={socialClassName}
                        >
                            <Linkedin className="h-4 w-4" aria-hidden="true" />
                        </a>
                    </div>
                </div>

                <div className="mt-12 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-border pt-8">
                    {/* The year is baked into the prerendered HTML at build time;
                        a build from last year must not fail hydration. */}
                    <p className="text-sm text-muted-foreground" suppressHydrationWarning>
                        © {new Date().getFullYear()} {personalInfo.name}, full-stack developer in Ottawa, Canada
                    </p>
                    <button
                        type="button"
                        onClick={scrollToTop}
                        data-track="back_to_top"
                        className="group inline-flex min-h-11 items-center gap-3 rounded-full text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
                    >
                        Back to top
                        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary transition-[transform,background-color] duration-300 group-hover:-translate-y-1 group-hover:bg-accent motion-reduce:transition-none">
                            <ArrowUp className="h-5 w-5" aria-hidden="true" />
                        </span>
                    </button>
                </div>
            </div>
        </footer>
    );
}
