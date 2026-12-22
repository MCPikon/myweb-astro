import { defineConfig, fontProviders } from "astro/config";
import sitemap from "@astrojs/sitemap";
import robotsTxt from "astro-robots-txt";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://javier-picon.vercel.app",
  vite: {
    plugins: [tailwindcss()],
    // Asegura que los estilos no se pierdan entre componentes
    scopedStyleStrategy: "where",
  },
  fonts: [
    {
      name: "IBM Plex Sans",
      cssVariable: "--font-ibm-plex-sans",
      provider: fontProviders.google(),
    },
  ],
  integrations: [
    sitemap(),
    robotsTxt({
      sitemap: [
        "https://javier-picon.vercel.app/sitemap-0.xml",
        "http://javier-picon.vercel.app/sitemap-index.xml",
      ],
    }),
  ],
  i18n: {
    defaultLocale: "es",
    locales: ["es", "en"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
