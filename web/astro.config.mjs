import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

export default defineConfig({
  integrations: [
    starlight({
      title: "micro:bit everywhere",
      components: {
        Hero: "./src/components/HomeHero.astro",
      },
      sidebar: [
        {
          label: "Subjects",
          autogenerate: { directory: "subjects" },
        },
      ],
    }),
  ],
});
