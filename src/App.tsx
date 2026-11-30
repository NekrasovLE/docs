import { useEffect } from "react";
import { BrowserRouter, useLocation } from "react-router-dom";
import { WikiProvider, AnalyticsTracker, WikiRoutes } from "@life-exe/wiki-engine";
import { wikiConfig } from "./wiki.config";
import { wikiData } from "./wikiData";

function AnchorHighlighter() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document
      .querySelectorAll(".wiki-anchor-highlight")
      .forEach((node) => node.classList.remove("wiki-anchor-highlight"));

    if (!hash) return;
    const id = decodeURIComponent(hash.slice(1));

    const timer = window.setTimeout(() => {
      const target = document.getElementById(id);
      if (!target) return;

      const row = target.closest("tr") ?? target;
      row.classList.add("wiki-anchor-highlight");
      row.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 120);

    return () => window.clearTimeout(timer);
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <WikiProvider config={wikiConfig} data={wikiData}>
      <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, "")}>
        <AnalyticsTracker />
        <AnchorHighlighter />
        <WikiRoutes />
      </BrowserRouter>
    </WikiProvider>
  );
}