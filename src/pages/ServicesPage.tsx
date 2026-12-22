import { useState, type ComponentProps, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Linkedin, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import BackLink from "@/components/portfolio/BackLink";
import Layout from "@/components/portfolio/Layout";
import Band, { sectionHeadingClass, smallHeadingClass } from "@/components/portfolio/Section";
import ContactRow from "@/components/portfolio/ContactRow";
import { PageSky } from "@/components/portfolio/brand/PageSky";
import Accordion from "@/components/portfolio/services/Accordion";
import ClientResults from "@/components/portfolio/services/ClientResults";
import PackageCard from "@/components/portfolio/services/PackageCard";
import PackageComparison from "@/components/portfolio/services/PackageComparison";
import ProcessSteps from "@/components/portfolio/services/ProcessSteps";
import ProjectBrief from "@/components/portfolio/services/ProjectBrief";
import { scrollToSection } from "@/components/navigation";
import { personalInfo } from "@/data/personalInfo";
import { imgSize } from "@/data/imageDimensions";
import {
  HOURLY_RATE,
  carePlans,
  formatAddonPrice,
  formatPrice,
  formatRange,
  serviceAddons,
  servicePackages,
} from "@/data/services";

/**
 * Freelance services page: packages, client results, the process and the
 * project brief, then add-ons and FAQ for anyone who wants the details.
 *
 * Kept deliberately short — the full price list lives in the proposal
 * documents. Reached from the navbar, the hero, the homepage Services section
 * and the footer, or shared directly with clients. Section ids must not collide with homepage sections
 * (about, skills, …). The brief uses `contact` with `data-page-section`, so the
 * navbar's Contact link and the "Let's talk" button scroll to it on this page.
 */

/** A link that scrolls down to the project brief. */
function BriefLink({ children, ...props }: Omit<ComponentProps<"a">, "href" | "onClick">) {
  return (
    <a
      href="#contact"
      onClick={(event) => {
        event.preventDefault();
        scrollToSection("#contact");
      }}
      {...props}
    >
      {children}
    </a>
  );
}

const textLinkClass =
  "font-medium text-foreground underline decoration-foreground/40 underline-offset-4 transition-colors hover:decoration-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

interface FaqPoint {
  /** Short bold prefix, so a row can be scanned without reading all of it. */
  label?: string;
  text: ReactNode;
}

interface FaqItem {
  question: string;
  /** The direct answer, in one sentence. */
  lead: string;
  points?: FaqPoint[];
}

const faqGroups: { title: string; items: FaqItem[] }[] = [
  {
    title: "Getting started",
    items: [
      {
        question: "How do we start?",
        lead: "Fill in the brief, or contact me directly. Either way, we start with a short call.",
        points: [
          {
            label: "Estimate",
            text: (
              <>
                <BriefLink className={textLinkClass}>the brief</BriefLink>{" "}
                takes a few minutes and gives you a rough estimate. I reply within 1–2 business days.
              </>
            ),
          },
          {
            label: "Direct",
            text: (
              <>
                <a href={`mailto:${personalInfo.email}`} className={textLinkClass}>
                  email
                </a>{" "}
                or{" "}
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className={textLinkClass}>
                  LinkedIn
                </a>
                , if you'd rather just describe your project.
              </>
            ),
          },
          {
            label: "Next",
            text: "a short call, then a fixed price and timeline within 2 business days, then the contract and deposit.",
          },
        ],
      },
      {
        question: "Why do we sign a contract?",
        lead: "It protects both of us. Everything we agreed on is in writing, and you read it before you pay anything.",
        points: [
          { label: "For you", text: "the scope, fixed price, timeline, revisions and your ownership of the site are written down." },
          { label: "For me", text: "the payment schedule, the deadlines for your content and feedback, and what counts as extra work are clear." },
          { label: "If something changes", text: "we refer back to the contract and agree on any change in writing first." },
        ],
      },
      {
        question: "How does payment work?",
        lead: "You pay in stages by Interac e-Transfer, and invoices are due within 7 days.",
        points: [
          { label: "Under $2,000", text: "50% deposit, 50% before launch." },
          { label: "$2,000 and up", text: "40% deposit, 30% after design approval, 30% before launch." },
          { label: "Website Audit", text: "paid in full upfront." },
          { label: "Care plans", text: "monthly in advance." },
          { text: "The deposit is non-refundable, as it reserves my time." },
        ],
      },
      {
        question: "When does the timeline start?",
        lead: "Once the contract is signed, the deposit is paid and I have your text and photos.",
        points: [
          { text: "If content or feedback is delayed by more than 14 days, the project pauses and resumes at my next available opening." },
        ],
      },
    ],
  },
  {
    title: "During the project",
    items: [
      {
        question: "How many rounds of revisions are included?",
        lead: "1 to 3, depending on your package. One round is one combined list of changes.",
        points: [
          { label: "Landing", text: "1 round." },
          { label: "Small Business and E-commerce", text: "2 rounds." },
          { label: "Business Pro", text: "3 rounds." },
          { label: "Extra rounds", text: `${formatPrice(HOURLY_RATE)} / hour, agreed with you before I start.` },
        ],
      },
      {
        question: "Do you write the text or take the photos?",
        lead: "Not included: copywriting, translation, photography and logo design.",
        points: [{ text: "I'll tell you what each page needs, and stock images can work as a start." },
        { text: "I can write basic placeholder text for you, but it will need to be replaced with your own content." },
        ],
      },
      {
        question: "What will my site be built on?",
        lead: "You don't need to decide. I'll recommend what fits on our call.",
        points: [
          { label: "Wix or Squarespace", text: "costs less up front and is simple to run, but has a monthly fee and platform limits." },
          { label: "WordPress", text: "flexible, with an easy editor; hosting is a small monthly cost." },
          { label: "Custom code", text: "costs more up front, with fewer limits and more control over design and features. A custom admin panel can be included." },
          { label: "Shopify (stores)", text: "has a monthly platform fee." },
        ],
      },
    ],
  },
  {
    title: "After launch",
    items: [
      {
        question: "Can I edit my site myself?",
        lead: "Yes, on almost every package. The one exception is a Landing page in custom code.",
        points: [
          { label: "Landing in custom code", text: "no editor, so send changes to me." },
          { label: "Landing on a website builder", text: "yes, in the builder." },
          { label: "Small Business and Business Pro", text: "yes, in the builder or in a dashboard on custom code." },
          { label: "E-commerce", text: "yes, in the Shopify dashboard." },
        ],
      },
      {
        question: "Who owns the website?",
        lead: "You do, once the project is paid in full.",
        points: [
          { text: "That covers the final design and the custom code written for it." },
          { text: "Domain, hosting and CMS accounts are in your name, with me added as a developer." },
        ],
      },
      {
        question: "What happens after launch?",
        lead: "You can choose a care plan or have edits billed hourly.",
        points: [
          { text: "Small Business sites in custom code and all Business Pro sites include a 30-day bug-fix warranty." },
        ],
      },
    ],
  },
  {
    title: "Good to know",
    items: [
      {
        question: "What is launch pricing?",
        lead: "Reduced rates for my first clients, in exchange for a short testimonial and a portfolio spot.",
        points: [{ text: "If you'd rather keep the project private, the regular price applies." }],
      },
      {
        question: "What does \"usable by everyone\" mean?",
        lead: "Clear text, good contrast, and pages that work with a keyboard or a screen reader.",
        points: [
          { label: "Custom code", text: "built to the WCAG 2.1 AA standard." },
          { label: "Website builders and Shopify", text: "same practices, as far as the platform allows." },
        ],
      },
    ],
  },
];

// Add-ons that bring in bookings or sales; everything else is "More content",
// so a new add-on in services.ts always shows up somewhere.
const SALES_ADDON_IDS = ["booking", "online-ordering", "payments", "shop", "menu-qr"];

const addonGroups = [
  {
    title: "Take bookings & sales",
    addons: SALES_ADDON_IDS.flatMap((id) => serviceAddons.filter((addon) => addon.id === id)),
  },
  {
    title: "More content",
    addons: serviceAddons.filter((addon) => !SALES_ADDON_IDS.includes(addon.id)),
  },
];

const websitePackages = servicePackages.filter((pkg) => pkg.group === "website");
const existingSitePackages = servicePackages.filter((pkg) => pkg.group === "existing");
const lowestPrice = Math.min(...websitePackages.map((pkg) => pkg.price.from));

const panelClass = "divide-y divide-border rounded-lg bg-card shadow-[0_28px_60px_-28px_rgb(0_0_0/0.8)]";
const priceRowClass = "flex justify-between gap-6 py-3.5";

export default function ServicesPage() {
  const [packageId, setPackageId] = useState("");

  const startWithPackage = (id: string) => {
    setPackageId(id);
    scrollToSection("#contact");
  };

  return (
    <Layout>
      <div className="relative isolate">
        <PageSky />
        <div className="wrapper pb-16 pt-28 md:pb-24 md:pt-36">
          <BackLink to="/">Back home</BackLink>
          <h1 className="mt-6 text-balance text-[2.5rem] font-extrabold leading-[1.08] md:mt-8 tracking-tight text-foreground sm:text-6xl xl:text-[4rem]">
            Web Design & Development in Ottawa
          </h1>
          <div className="mt-8 flex flex-col gap-x-16 gap-y-10 md:mt-10 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="max-w-[60ch] text-pretty text-lg leading-[1.8] text-foreground">
                I design and build websites for small businesses, in Ottawa and across Canada. You get a
                fixed price before I start, and one person to talk to from the first call to launch.
              </p>
              <p className="mt-6 leading-relaxed text-foreground/80">
                Websites from <span className="font-semibold text-star">{formatPrice(lowestPrice)}</span>. I
                reply within 1–2 business days.
              </p>
            </div>
            <div data-hides-fab className="flex shrink-0 flex-wrap items-center gap-3 sm:gap-4">
              <Button variant="accent" size="lg" asChild>
                <BriefLink data-track="services_hero_brief">
                  Get an estimate
                  <ArrowRight aria-hidden="true" />
                </BriefLink>
              </Button>
              <Button variant="quiet" size="lg" asChild>
                <Link to="/projects" data-track="services_hero_projects">
                  See my projects
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <Band id="packages" tone="raised" aria-labelledby="packages-title" className="pt-16 md:pt-20">
        <h2 id="packages-title" className={sectionHeadingClass}>
          Packages
        </h2>
        <p className="mt-5 max-w-[60ch] text-pretty text-lg leading-relaxed text-muted-foreground">
          Every site works on phones, is usable by everyone, and is set up to be found on Google.
        </p>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-5 xl:gap-6">
          {websitePackages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} onSelect={startWithPackage} />
          ))}
        </div>

        {/* Secondary options stay one line of text, never a second row of cards. */}
        <p className="mt-10 text-pretty text-lg leading-relaxed text-muted-foreground">
          Already have a site?{" "}
          {existingSitePackages.map((pkg, index) => (
            <span key={pkg.id}>
              {index > 0 && " or "}
              <button
                type="button"
                onClick={() => startWithPackage(pkg.id)}
                data-track="services_package_select"
                data-track-label={pkg.id}
                className={`tap-area ${textLinkClass}`}
              >
                {pkg.name}
              </button>{" "}
              <span className="whitespace-nowrap">({formatRange(pkg.price)})</span>
            </span>
          ))}
          .
        </p>

        <div className={`mt-8 ${panelClass}`}>
          <Accordion title="Compare packages side by side">
            <PackageComparison packages={websitePackages} />
          </Accordion>
        </div>

        {/* One quiet line of small print; the details are in the FAQ. */}
        <p className="mt-6 max-w-[95ch] text-pretty text-sm leading-relaxed text-muted-foreground">
          Launch prices in CAD, no sales tax. Hosting, domain and platform fees
          are paid separately; I'll help you set them up. Not sure which
          package fits? I'll recommend one on our call.
        </p>
      </Band>

      <Band aria-labelledby="results-title" className="pb-0 md:pb-0">
        <h2 id="results-title" className={smallHeadingClass}>
          Results from real projects
        </h2>
        <div className="mt-8">
          <ClientResults />
        </div>
      </Band>

      <Band id="process" aria-labelledby="process-title" className="pt-16 md:pt-20">
        <h2 id="process-title" className={smallHeadingClass}>
          How we work together
        </h2>
        <div className="mt-8">
          <ProcessSteps />
        </div>
      </Band>

      <section
        id="contact"
        data-page-section
        aria-labelledby="brief-title"
        className="band band-raised py-20 md:py-28"
      >
        <div className="wrapper">
          <div className="mb-12 flex flex-col gap-x-16 gap-y-8 lg:flex-row lg:items-end lg:justify-between">
            <h2 id="brief-title" className={sectionHeadingClass}>
              Get an estimate
            </h2>
            {/* People hire a person: a face next to the form they're about to send. */}
            <div className="flex items-center gap-5">
              <span className="block h-20 w-20 shrink-0 overflow-hidden rounded-full">
                <img
                  src={personalInfo.image}
                  alt={personalInfo.name}
                  width={imgSize(personalInfo.image)?.w}
                  height={imgSize(personalInfo.image)?.h}
                  loading="lazy"
                  decoding="async"
                  // Portrait source: shift the square crop down from the sky to the face.
                  className="h-full w-full origin-[49%_45%] scale-125 object-cover object-[50%_35%]"
                />
              </span>
              <p className="max-w-[48ch] text-pretty leading-relaxed text-muted-foreground">
                A few quick steps. I design, build and support every site myself,
                and I'll reply within <span className="whitespace-nowrap">1–2 business days</span>.
                <span className="mt-1 block font-semibold text-foreground">{personalInfo.name}</span>
              </p>
            </div>
          </div>
          <ProjectBrief packageId={packageId} onPackageChange={setPackageId} />
        </div>
      </section>

      <Band id="extras" aria-labelledby="extras-title" className="pb-0 md:pb-0">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="extras-title" className={smallHeadingClass}>
              Add-ons & care plans
            </h2>
            <p className="mt-5 max-w-[40ch] text-pretty text-lg leading-relaxed text-muted-foreground">
              Optional extras. Pick them in the{" "}
              <BriefLink className={`tap-area ${textLinkClass}`} data-track="services_extras_estimate">
                estimate
              </BriefLink>{" "}
              and the price updates for you.
            </p>
          </div>

          {/* Prices stay folded away, like the package comparison: the estimate
              above is the place to see what a choice costs. */}
          <div className={`lg:col-span-8 lg:self-start ${panelClass}`}>
            <Accordion title="Add-ons: booking, ordering, a shop, a blog and more">
              <div className="grid gap-x-12 gap-y-8 md:grid-cols-2">
                {addonGroups.map((group) => (
                  <div key={group.title}>
                    <h4 className="font-semibold text-star">{group.title}</h4>
                    <ul className="mt-2 divide-y divide-border">
                      {group.addons.map((addon) => (
                        <li key={addon.id} className={priceRowClass}>
                          <span className="text-foreground">{addon.label}</span>
                          <span className="shrink-0 text-muted-foreground">{formatAddonPrice(addon)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <ul className="mt-4 divide-y divide-border border-t border-border">
                <li className={priceRowClass}>
                  <span className="text-foreground">Edits and small features</span>
                  <span className="shrink-0 text-muted-foreground">{formatPrice(HOURLY_RATE)} / hour</span>
                </li>
                <li className={priceRowClass}>
                  <span className="text-foreground">Need something else? Ask me.</span>
                  <span className="shrink-0 text-muted-foreground">On request</span>
                </li>
              </ul>
            </Accordion>

            <Accordion title="Care plans after launch">
              <ul className="divide-y divide-border">
                {carePlans.map((plan) => (
                  <li key={plan.id} className={priceRowClass}>
                    <span>
                      <span className="block font-medium text-foreground">{plan.name}</span>
                      <span className="text-muted-foreground">{plan.includes}</span>
                    </span>
                    <span className="shrink-0 text-muted-foreground">
                      {formatPrice(plan.pricePerMonth)} / mo
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-muted-foreground">
                Care plans run for at least 3 months, then month to month.
              </p>
            </Accordion>
          </div>
        </div>
      </Band>

      <Band id="faq" aria-labelledby="faq-title" className="pb-10 md:pb-12">
        <div className="grid gap-x-16 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-8 lg:col-start-5 lg:row-start-1">
            <div className="space-y-10">
              {faqGroups.map((group) => (
                <div key={group.title}>
                  <h3 className="text-lg font-semibold text-star">{group.title}</h3>
                  <div className={`mt-4 ${panelClass}`}>
                    {group.items.map((item) => (
                      <Accordion key={item.question} title={item.question} headingLevel="h4">
                        <p className="max-w-[68ch] leading-relaxed text-foreground">{item.lead}</p>
                        {item.points && (
                          <ul className="mt-3 max-w-[68ch] list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground marker:text-star">
                            {item.points.map((point, index) => (
                              <li key={point.label ?? index}>
                                {point.label && (
                                  <span className="font-medium text-foreground">{point.label}: </span>
                                )}
                                {point.text}
                              </li>
                            ))}
                          </ul>
                        )}
                      </Accordion>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Same direct-contact rows as the homepage contact section. */}
          <div className="contents lg:sticky lg:top-28 lg:col-span-4 lg:row-start-1 lg:block lg:self-start">
            <h2 id="faq-title" className={`order-first ${smallHeadingClass}`}>
              FAQ
            </h2>
            <aside aria-labelledby="direct-contact-title" className="lg:mt-8">
              <h3 id="direct-contact-title" className="text-xl font-bold tracking-tight text-foreground">
                Still have questions?
              </h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                Write to me, and I'll be happy to talk it through.
              </p>
              <div className="mt-6 border-b border-border">
                <ContactRow
                  icon={Mail}
                  label="Email"
                  value={personalInfo.email}
                  href={`mailto:${personalInfo.email}`}
                />
                <ContactRow
                  icon={Linkedin}
                  label="LinkedIn"
                  value="linkedin.com/in/anna-nikiforova-ac"
                  href={personalInfo.linkedin}
                  external
                />
                <ContactRow icon={MapPin} label="Location" value={personalInfo.address} />
              </div>
            </aside>
          </div>
        </div>
      </Band>
    </Layout>
  );
}
