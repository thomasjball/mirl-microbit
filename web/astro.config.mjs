import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

export default defineConfig({
  site: process.env.PAGES_SITE,
  base: process.env.PAGES_BASE_PATH || "/",
  compressHTML: true,
  integrations: [
    starlight({
      title: "micro:bit everywhere",
      components: {
        Hero: "./src/components/HomeHero.astro",
      },
      sidebar: [
        {
          label: "Subjects",
          items: [{ autogenerate: { directory: "subjects" } }],
        },
      ],
    }),
  ],
});
