import { createRoot, hydrateRoot } from "react-dom/client";
import "@fontsource-variable/montserrat";
import App from "./App.tsx";
import "./index.css";

const container = document.getElementById("root")!;

// Production HTML is prerendered at build time (see `entry-server.tsx`), so
// hydrate it; the dev server serves an empty root and renders from scratch.
// Vercel serves the 404 shell for every unknown URL, and the router may render
// something else there (an unknown /project/:id shows "Project not found"), so
// that shell is rendered fresh instead of hydrated. It is the only page without
// a canonical link; `noindex` alone would also match /brief.
const isNotFoundShell = !document.querySelector('link[rel="canonical"]');

if (container.hasChildNodes() && !isNotFoundShell) {
  hydrateRoot(container, <App />);
} else {
  createRoot(container).render(<App />);
}
