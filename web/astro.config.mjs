import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

export default defineConfig({
  integrations: [
    starlight({
      title: "micro:bit Across the Curriculum",
      sidebar: [
        {
          label: "Subjects",
          autogenerate: { directory: "subjects" },
        },
      ],
    }),
  ],
});
