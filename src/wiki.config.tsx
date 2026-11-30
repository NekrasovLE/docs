import { defineWikiConfig } from "@life-exe/wiki-engine";
import { Magnet, Rocket, Cpu, Layers, ExternalLink, Code2, Sparkles, BookOpen } from "lucide-react";

export const wikiConfig = defineWikiConfig({
  siteTitle: {
    ru: "PointSnap — Документация плагина для Unreal Engine",
    en: "PointSnap — Unreal Engine Plugin Documentation",
  },
  brand: {
    title: "PointSnap",
    subtitle: "Unreal Engine Plugin",
    showAccentDot: true,
    homeLink: "/",
  },
  defaultLanguage: "en",
  supportedLanguages: ["en", "ru"],
  headerLinks: [
    {
      label: "FAB",
      url: "https://www.fab.com/sellers/NekrasovLE",
      external: true,
    },
    {
      label: "GitHub",
      url: "https://github.com/NekrasovLE",
      external: true,
    },
  ],
  icons: {
    plugin: <Magnet size={17} />,
    start: <Rocket size={17} />,
    features: <Sparkles size={17} />,
    component: <Layers size={17} />,
    physics: <Cpu size={17} />,
    api: <Code2 size={17} />,
    manual: <BookOpen size={17} />,
    external: <ExternalLink size={17} />,
  },
  cookieConsent: { enabled: false },
});