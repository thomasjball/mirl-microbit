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

# goals

- use astro starlight
- have an index with a separate page for each subject
- link to assets that are not included on or linked to https://microbit.org
- answer the following questions for each asset
   - are MakeCode/MicroPython programs available?
   - does it require micro:bit V2?
   - does it include accessories? Are they available?
   - does it come with instructions?

# local development

Install dependencies and start the local development server:

```sh
npm install
npm run dev
```

Build the site for production with `npm run build`, or preview a production build with `npm run preview`.

Subject pages live in `src/content/docs/subjects/`. When adding an external resource, verify that it is not already included on or linked from microbit.org, and record program availability, micro:bit V2 requirements, accessory requirements and availability, and whether instructions are provided.


