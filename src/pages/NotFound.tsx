import MissingPage from "@/components/portfolio/MissingPage";

// Vercel serves dist/404.html (meta robots: noindex) for unknown URLs and the
// SPA router renders this page for client-side misses.
const NotFound = () => (
  <MissingPage title="404" text="There is no page at this address. The link may be old or have a typo." to="/" linkLabel="Go to the home page" />
);

export default NotFound;
