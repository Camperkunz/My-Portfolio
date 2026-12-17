import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "./Layout";
import { PageSky } from "./brand/PageSky";

interface MissingPageProps {
  title: string;
  text: string;
  to: string;
  linkLabel: string;
}

/** Nothing at this address: the unknown-route page and unknown projects. */
export default function MissingPage({ title, text, to, linkLabel }: MissingPageProps) {
  return (
    <Layout>
      <div className="relative isolate">
        <PageSky />
        <div className="wrapper flex min-h-[70svh] flex-col items-start justify-center pb-16 pt-32">
          <h1 className="text-balance text-5xl font-extrabold leading-none tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            {title}
          </h1>
          <p className="mt-6 text-pretty text-lg leading-relaxed text-foreground">{text}</p>
          <Button variant="accent" size="lg" className="mt-8" asChild>
            <Link to={to}>
              <ArrowLeft aria-hidden="true" />
              {linkLabel}
            </Link>
          </Button>
        </div>
      </div>
    </Layout>
  );
}
