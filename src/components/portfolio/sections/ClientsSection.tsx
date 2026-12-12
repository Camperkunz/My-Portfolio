import { clients } from "@/data/clients";
import { imgSize } from "@/data/imageDimensions";

/**
 * Client logos right under the hero, on the page's two edges: label on the
 * left, logos from the content edge. They are forced to a white silhouette so
 * marks of different colours carry the same weight.
 */
export default function ClientsSection() {
  return (
    <section id="clients" className="wrapper grid items-center gap-x-8 gap-y-8 pb-14 pt-6 lg:grid-cols-12">
      <h2 className="text-sm text-muted-foreground/80 lg:col-span-4">
        Clients I've worked with
      </h2>

      <ul className="flex flex-wrap items-center gap-x-10 gap-y-8 lg:col-span-8 lg:justify-between lg:gap-x-6">
        {clients.map((client) => {
          // Intrinsic size keeps the aspect ratio while CSS fixes the height,
          // so the strip never shifts layout while the logos load.
          const size = imgSize(client.logo);
          const logo = (
            <img
              src={client.logo}
              alt={`${client.name} logo`}
              width={size?.w}
              height={size?.h}
              loading="lazy"
              decoding="async"
              className="client-logo h-11 w-auto max-w-full object-contain md:h-[3.25rem]"
            />
          );

          // A client whose site is offline keeps its logo, without a link.
          return (
            <li key={client.name}>
              {client.url ? (
                <a
                  href={client.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${client.name} website (opens in a new tab)`}
                  data-track="client_logo_click"
                  data-track-label={client.name}
                  className="inline-flex min-w-11 items-center justify-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
                >
                  {logo}
                </a>
              ) : (
                <span className="inline-flex items-center justify-center">{logo}</span>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
