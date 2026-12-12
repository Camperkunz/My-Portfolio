import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { scrollToSection } from "@/components/navigation";
import { Button } from "@/components/ui/button";
import Band, { sectionHeadingClass } from "../Section";

/**
 * Deliberately no prices here: the section shows the shape of the help, for a
 * client and for a team. Packages and prices live on /services.
 */
const capabilities = [
  {
    title: "Websites from scratch",
    description: "Custom websites designed and built around your business and its goals.",
  },
  {
    title: "An admin panel you can use",
    description: "Change photos, prices, menus and texts yourself, from a phone or a computer. No code, no waiting.",
  },
  {
    title: "Design that is easy to use",
    description: "Clear pages, readable text and buttons you can't miss, on a phone and on a computer.",
  },
  {
    title: "Code that keeps working",
    description: "React, TypeScript, Shopify or WordPress, with bookings, orders or payments when the business needs them.",
  },
];

export default function ServicesSection() {
  return (
    <Band id="services" tone="mist">
      <div className="grid gap-x-16 gap-y-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <h2 className={sectionHeadingClass}>One person, from idea to launch.</h2>
          <p className="mt-6 max-w-[56ch] text-pretty text-lg leading-relaxed text-muted-foreground">
            I handle the design, development and everything in between. You get a website that works for your business and the freedom to manage it yourself.
          </p>
          <Button variant="accent" size="lg" className="mt-8" asChild>
            <Link to="/services" data-track="services_page_link">
              See packages and prices
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          <p className="mt-5 text-muted-foreground">
            Hiring, or not sure what you need?{" "}
            <a
              href="/#contact"
              onClick={(event) => {
                event.preventDefault();
                scrollToSection("#contact");
              }}
              data-track="services_contact_cta"
              className="tap-area whitespace-nowrap font-medium text-foreground underline decoration-foreground/40 underline-offset-4 transition-colors hover:decoration-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Let's talk
            </a>
          </p>
        </div>

        {/* One block split by hairlines: the gaps show the border colour. */}
        <ul className="grid gap-px overflow-hidden rounded-lg bg-border shadow-[0_28px_60px_-24px_rgb(0_0_0/0.8)] sm:grid-cols-2 lg:col-span-7">
          {capabilities.map((capability) => (
            <li
              key={capability.title}
              className="group bg-card p-7 transition-colors duration-300 hover:bg-[color-mix(in_srgb,hsl(var(--card))_88%,white)] sm:p-8"
            >
              <h3 className="text-balance text-xl font-bold leading-snug tracking-tight text-foreground transition-colors duration-300 group-hover:text-starlight">
                {capability.title}
              </h3>
              <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">{capability.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </Band>
  );
}
