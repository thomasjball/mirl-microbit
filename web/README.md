This web site provides teachers with pointers to the use of micro:bit in a variety of subjects,
including:

- Computer Science & Coding: Teaching logic, loops, variables, and algorithms using block-based coding (MakeCode), Python, or JavaScript.
- Science (Physics, Biology & Environmental): Acting as a data logger using its built-in sensors to measure temperature, light, sound, and acceleration, or monitoring soil moisture for plant growth.
- Mathematics: Exploring geometry, probability (creating digital dice or coin flippers), coordinates on the 5x5 LED grid, and real-time data graphing.
- Design & Technology (Engineering): Serving as the "brain" for robotics, cardboard prototypes, smart home models, and basic electronic circuits.
- Music & Sound: Generating melodies, building DIY instruments (like a step-sequencer or air guitar), and experimenting with pitch and tempo.
- Physical Education & Health: Creating step counters, reaction-time testers, and interval timers for fitness tracking.
- Art & Textiles: Integrating into wearable tech, interactive sculptures, or light-up clothing using conductive thread.
- Geography: Using the built-in magnetometer as a digital compass to study navigation and magnetic fields
- Networking & Communications: Using the built-in radio and Bluetooth features to build peer-to-peer networks, send encrypted messages (cryptography), or simulate packet switching and mesh networks.
- Transportation & Logistics: Modeling autonomous vehicles, building smart traffic light systems, tracking cargo movement with accelerometers, or simulating railway signaling.
- Cybersecurity: Practicing basic encryption (like Caesar ciphers) over radio waves and learning how to intercept or secure wireless data broadcasts.
- Agriculture & Food Science: Automating greenhouse watering systems, tracking temperature stability for food storage, or monitoring livestock activity.
- Disaster Response & Safety: Building earthquake detectors (seismographs), flood water-level alarms, or emergency beacon transmitters.
- Economics & Business: Creating digital point-of-sale counters, tracking foot traffic in a mock storefront, or modeling supply chain tracking.
- Language & Literacy: Programming scrolling text displays for storytelling, building interactive translation flashcards, or sending Morse code messages.

# instructions

- use astro starlight
- have an index with a separate page for each subject
- answer the following questions for each asset
   - are MakeCode/MicroPython programs available?
   - does it require micro:bit V2?
   - does it include accessories? Are they available?
   - does it come with instructions?
   - is there an associated video?
   - is it a news item?
- use cards to show each asset, with a brief description and pic, if possible, linking to the page of the asset

# local development

Use Node.js 22.23.4 or newer. Install dependencies and start the local development server:

```sh
npm ci
npm run dev
```

Build the site for production with `npm run build`, or preview a production build with `npm run preview`.

Subject pages live in `src/content/docs/subjects/`. Resources from microbit.org and other sites are welcome.

## Publishing

The GitHub Actions workflow builds and publishes the site to GitHub Pages on pushes to `main` and can also be run manually. In the repository's **Settings → Pages**, select **GitHub Actions** as the build and deployment source.

The workflow supplies the Pages site URL and base path to Astro, so links work both on GitHub Pages and in local development. To reproduce a project-site build locally:

```sh
PAGES_SITE=https://thomasjball.github.io PAGES_BASE_PATH=/mirl-microbit npm run build
```

## Finding and adding resources

Asset records live in `src/data/assets/`, one JSON file per resource. All subject pages automatically display approved records whose `subjects` include the page's filename (without `.mdx`).
The agriculture page groups lessons, curricula, and projects together, with separate sections for kits, videos, and news or other resources.

1. Discover a draft and candidate links from a page:

   ```sh
   npm run --silent assets:discover -- https://growable.unl.edu/garden-tools-project/ agriculture-food-science > draft.json
   ```

   The output contains a `draft` object, an optional suggested `candidateImage`, and up to 100 candidate links, not a finished record. Links can include navigation and unrelated pages. This script fetches only the supplied URL; review candidates before fetching them. Some sites may block automated requests or require JavaScript.
2. Copy the `draft` object into a new JSON file in `src/data/assets/` and review the original resource.

   Each record has this metadata:

   - `title`: the resource's display name.
   - `url`: the canonical resource page URL.
   - `description`: a concise summary displayed on subject cards.
   - `subjects`: subject filename slugs, such as `agriculture-food-science`, that should display the resource.
   - `type`: `lesson`, `curriculum`, `project`, `kit`, `video`, `news`, or `other`.
   - `review`: `status` is `draft` or `approved`; approved records also require `checkedAt` as a `YYYY-MM-DD` review date.
   - `programs`: `makecode` and `micropython` facts describing whether programs are available.
   - `requiresV2`: whether the resource requires a micro:bit V2.
   - `accessories`: three separate facts: `required`, `included`, and `available`.
   - `instructions`: whether instructions are provided.
   - `video`: whether an associated video is provided.

   Each fact uses a `status`, an optional `note`, and, for `yes` or `no`, a `source` URL:

   ```json
   { "status": "yes", "note": "Optional context", "source": "https://example.com/evidence" }
   ```

   Use `yes` or `no` only for facts supported by a source URL. Use `unknown` when the fact is unverified rather than using `no`. Keep the two program formats separate, and keep the required, included, and currently available accessory facts separate.
3. If an image can be displayed with permission, add an `image` object with `url`, `alt`, `credit`, and `source`. Do not copy or hotlink images without checking their terms. Images are optional.
4. Set `review.status` to `approved` and `review.checkedAt` to the review date. Draft records are validated but are not displayed on the site. Run `npm run assets:validate` and `npm run build`.

The validator checks field shapes, evidence for known facts, subject names, and duplicate normalized URLs. `npm run assets:check-links` separately checks resource URLs over the network; failures can also be caused by site restrictions or transient errors and should be reviewed. Validation does not verify the accuracy of claims or image permissions.

# Agricultural and Food Science Assets

- https://microbit.org/teach/lessons/helping-plants-grow-auto-farmer/
- https://microbit.org/teach/lessons/helping-plants-grow/ 
- https://growable.unl.edu/garden-tools-project/
- https://digitalag.mste.illinois.edu/smart-plant-care/
- https://www.youtube.com/watch?v=4T6fQP_4afE
- https://www.elecfreaks.com/learn-en/microbitKit/smart_agriculture_kit/microbit-Smart-Agriculture-Kit.html
    - https://shop.elecfreaks.com/products/elecfreaks-micro-bit-smart-agriculture-kit-without-micro-bit-board
- https://www.ffa.org/ffa-in-the-usa/farmbeats-technology-and-agriculture-working-together/
- https://makecode.microbit.org/projects/soil-moisture
- https://makecode.microbit.org/projects/plant-watering
- https://www.instructables.com/Automatic-Plant-Watering-System-Using-a-Microbit/
- https://www.youtube.com/watch?v=esbUdzT2Fa4
- https://education.theiet.org/primary/teaching-resources/smart-greenhouse-project-bbc-microbit
- https://microbit.org/projects/make-it-code-it/environment-exploration/


