/* Hero Section Configuration — Santosh Barkade */

export const CONFIG = {
  name: "SANTOSH BARKADE",
  eyebrow: "FREELANCE DEVELOPER • COMPUTER ENGINEERING STUDENT",
  roles: ["BACKEND DEVELOPER", "FULL-STACK DEVELOPER"],
  tagline: "Building reliable web applications, backend systems and AI-powered experiences.",
  primaryCta: "VIEW MY WORK",
  secondaryCta: "LET'S WORK TOGETHER",
  loaderWords: ["PRACTICAL", "SOFTWARE", "BUILT", "TO", "SCALE"],
  stats: {
    title: "AT A GLANCE",
    items: [
      { value: 4, pad: 2, label: "FEATURED PROJECTS" },
      { value: 5, pad: 2, label: "DEVELOPMENT SERVICES" },
      { value: 3, pad: 2, label: "CORE SPECIALIZATIONS" },
    ],
  },
  projectsSection: {
    eyebrow: "Selected Work",
    title: "Projects.",
    ctaLabel: "Start a Project Inquiry",
    ctaHref: "#contact",
  },
  contactEmail: "barkade3535@gmail.com",
  projects: [
    {
      id: "shrikrushna-sanstha",
      index: "01",
      title: "Shrikrushna Sanstha",
      cat: "Full-Stack Web",
      theme: "sandstone",
      sub: "Full-stack institutional website • React, TypeScript, PHP REST API & MySQL",
      positioning: "Full-stack institutional website",
      summary:
        "A bilingual Marathi-first institutional website with a decoupled backend and administrative CMS.",
      cover: "./assets/projects/shrikrushna-cover.webp",
      maskImg: "./assets/projects/shrikrushna-mask.webp",
      maskPos: "72% 50%",
      cardMeta: "INSTITUTIONAL WEB • BILINGUAL CMS",
      cardSub: "Marathi & English platform with CMS",
      coverAlt:
        "Shrikrushna Sanstha Marathi-first institutional homepage displaying Devanagari typography, sunset landscape hero, and four pillar cards",
      objectPosition: "0% 42%",
      gallery: [
        {
          src: "./assets/projects/shrikrushna-cover.webp",
          label: "Marathi Hero (Default)",
          alt: "Shrikrushna Sanstha Marathi homepage view",
        },
        {
          src: "./assets/projects/shrikrushna-en.webp",
          label: "English Switch View",
          alt: "Shrikrushna Sanstha homepage switched to English mode",
        },
      ],
      stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "PHP REST API", "MySQL / MariaDB"],
      liveUrl: "https://shrikrushna-sanstha-website-public.vercel.app/",
      repoUrl: "https://github.com/SantoshBarkade/shrikrushna-sanstha-website-public",
      detailBlocks: [
        {
          heading: "Overview",
          type: "text",
          body: "Bilingual Marathi-first and English public institutional web platform for Shrikrushna Sanskrutik va Gramin Vikas Sanstha, paired with a standalone backend administrative CMS architecture.",
        },
        {
          heading: "Purpose",
          type: "text",
          body: "Provide an accessible digital presence supporting Marathi-first public reading and structured administrative content management across institutional pages.",
        },
        {
          heading: "Key features",
          type: "list",
          items: [
            "Real-time Marathi-first and English bilingual interface switching",
            "Decoupled React and TypeScript frontend architecture paired with Tailwind CSS",
            "Standalone PHP REST API layer connected to MySQL / MariaDB administrative CMS schemas",
          ],
        },
        {
          heading: "My contribution",
          type: "text",
          roleHighlight: true,
          inSide: true,
          body: "Built the full-stack React + TypeScript + Vite + Tailwind CSS frontend interface alongside the decoupled PHP REST API and MySQL / MariaDB administrative CMS workflow.",
        },
      ],
      sideHeading: "Technical stack",
    },
    {
      id: "stride-protein-bar",
      index: "02",
      title: "STRIDE PROTEIN BAR",
      cat: "3D Web Concept",
      theme: "crimson",
      sub: "Self-directed concept showcase • Three.js, JavaScript & Express",
      positioning: "Self-directed concept showcase",
      summary:
        "A cinematic product website concept showcasing 3D product presentation and interactive product experiences.",
      cover: "./assets/projects/stride-cover.webp",
      maskImg: "./assets/projects/stride-mask.webp",
      maskPos: "70% 50%",
      cardMeta: "3D PRODUCT CONCEPT • FIVE FLAVORS",
      cardSub: "Tactile 3D concept showcase",
      coverAlt:
        "STRIDE PROTEIN BAR interactive flavors hero carousel displaying five plant protein bar packages with 3D-lit foil shading",
      objectPosition: "50% 48%",
      gallery: [
        {
          src: "./assets/projects/stride-cover.webp",
          label: "Flavors Carousel",
          alt: "STRIDE multi-flavor hero carousel showing Strawberry 05 and four sibling flavors",
        },
        {
          src: "./assets/projects/stride-range-3d.webp",
          label: "3-Pack Dark Studio",
          alt: "STRIDE custom 3-pack builder on dark charcoal studio stage with Berry Oat 3D package",
        },
      ],
      stack: ["Three.js", "JavaScript", "HTML", "Express"],
      liveUrl: "https://strideproteinbar.vercel.app/",
      repoUrl: "https://github.com/SantoshBarkade/Stride-Protein-Bar",
      detailBlocks: [
        {
          heading: "Overview",
          type: "text",
          body: "A self-directed cinematic product website concept exploring interactive 3D packaging presentation and tactile web storytelling across flavors and custom pack selection.",
        },
        {
          heading: "Concept",
          type: "text",
          body: "Created strictly as a self-directed interactive showcase concept to explore browser-based 3D brand presentation — not a commercial retail storefront or payment-enabled store.",
        },
        {
          heading: "3D product experience",
          type: "list",
          items: [
            "Interactive Three.js 3D bar presentation with specular foil wrapping and studio lighting",
            "Multi-flavor carousel and interactive 3-pack flavor selector workspace",
          ],
        },
        {
          heading: "My contribution",
          type: "text",
          roleHighlight: true,
          inSide: true,
          body: "Conceived, designed, and implemented the complete self-directed front-end concept, Three.js interactive 3D product views, and Express static serving layer.",
        },
      ],
      sideHeading: "Technical implementation",
    },
    {
      id: "qubit",
      index: "03",
      title: "QUBIT",
      cat: "Real-Time Quiz",
      theme: "cyan",
      sub: "Collaborative real-time quiz platform • Next.js, Express, Socket.IO & MongoDB",
      positioning: "Collaborative real-time quiz platform",
      summary:
        "Real-time campus quiz and room-session platform connecting participants and hosts through synchronized quiz rounds and live leaderboards.",
      cover: "./assets/projects/qubit-cover.webp",
      maskImg: "./assets/projects/qubit-mask.webp",
      maskPos: "68% 52%",
      cardMeta: "LIVE ROOM SYNC • LEADERBOARD",
      cardSub: "Play. Learn. Compete.",
      coverAlt:
        "QUBIT homepage displaying Play. Learn. Compete. headline alongside live mobile quiz interface mockup",
      objectPosition: "50% 50%",
      gallery: [
        {
          type: "quiz-demo",
          label: "Interactive Demo",
        },
        {
          src: "./assets/projects/qubit-cover.webp",
          label: "Landing & Quiz Preview",
          alt: "QUBIT landing page with Play. Learn. Compete. headline and mobile quiz preview",
        },
      ],
      interactiveDemo: {
        badge: "Interactive Demo",
        title: "Sample Live Quiz Preview",
        instruction:
          "Experience a local timed sample round modeled on QUBIT's synchronized question interface. Responses stay inside your browser without requiring a live backend session.",
        roundSeconds: 15,
        questions: [
          {
            topic: "Web Protocols",
            prompt: "Which HTTP status code confirms that a request succeeded and created a new resource?",
            options: ["200 OK", "201 Created", "204 No Content", "304 Not Modified"],
            correctIndex: 1,
            note: "201 Created signals successful resource creation, typically returning the new resource reference.",
          },
          {
            topic: "Astronomy",
            prompt: "Which planet in our solar system rotates on its side with an axial tilt near 98 degrees?",
            options: ["Venus", "Mars", "Uranus", "Neptune"],
            correctIndex: 2,
            note: "Uranus has an extreme 98-degree axial tilt, causing its poles to face the Sun for decades at a time.",
          },
          {
            topic: "Computing",
            prompt: "In binary encoding, how many distinct integer values can one unsigned 8-bit byte represent?",
            options: ["64", "128", "256", "512"],
            correctIndex: 2,
            note: "Eight binary bits provide 2^8 = 256 unique combinations, spanning values 0 through 255.",
          },
          {
            topic: "Geography",
            prompt: "Which ocean spans the largest surface area on Earth?",
            options: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"],
            correctIndex: 2,
            note: "The Pacific Ocean covers roughly 165 million square kilometers—nearly one-third of Earth's surface.",
          },
        ],
      },
      stack: ["Next.js", "React", "Express", "Socket.IO", "MongoDB", "Mongoose"],
      liveUrl: "https://qubit-live.vercel.app/",
      repoUrl: "https://github.com/SantoshBarkade/gdg-quiz",
      detailBlocks: [
        {
          heading: "Overview",
          type: "text",
          body: "Collaborative real-time quiz platform developed within Google Developer Groups On-Campus SKNCOE, pairing a Next.js and React interface with an Express, Socket.IO, MongoDB, and Mongoose backend.",
        },
        {
          heading: "Platform workflow",
          type: "text",
          body: "Participants enter live quiz rooms using session codes to answer timed quiz questions synchronized from a host dashboard while standings update on a live leaderboard.",
        },
        {
          heading: "Verified features",
          type: "list",
          items: [
            "Room-code-based participant joining",
            "Real-time quiz round synchronization",
            "Host dashboard",
            "Leaderboard",
          ],
        },
        {
          heading: "Collaboration",
          type: "text",
          roleHighlight: true,
          inSide: true,
          body: "Developed collaboratively within the Google Developer Groups On-Campus SKNCOE.",
        },
      ],
      sideHeading: "Technical stack",
    },
    {
      id: "gdg-skncoe",
      index: "04",
      title: "GDG SKNCOE",
      cat: "Community Site",
      theme: "cobalt",
      sub: "Official Google Developer Groups On-Campus SKNCOE chapter website",
      positioning: "Collaborative official Google Developer Groups On-Campus chapter website",
      summary:
        "Official chapter website for Google Developer Groups On-Campus SKNCOE organizing Events, Core Team, Projects, and Sponsors information.",
      cover: "./assets/projects/gdg-cover.webp",
      maskImg: "./assets/projects/gdg-mask.webp",
      maskPos: "70% 50%",
      cardMeta: "OFFICIAL CHAPTER HUB • EVENTS & TEAM",
      cardSub: "Empowering Innovators",
      coverAlt:
        "GDG SKNCOE homepage displaying Empowering Innovators hero banner and navigation bar",
      objectPosition: "50% 45%",
      gallery: [
        {
          src: "./assets/projects/gdg-cover.webp",
          label: "Homepage Hero",
          alt: "GDG On-Campus SKNCOE homepage hero banner",
        },
        {
          src: "./assets/projects/gdg-core.webp",
          label: "Core Team Page",
          alt: "GDG SKNCOE Core Team Building the Future Together banner",
        },
        {
          src: "./assets/projects/gdg-events.webp",
          label: "Events Timeline",
          alt: "GDG SKNCOE Events Journey Timeline page",
        },
      ],
      stack: [],
      liveUrl: "https://gdgskncoe.netlify.app/",
      repoUrl: null,
      detailBlocks: [
        {
          heading: "Overview",
          type: "text",
          body: "Collaborative official chapter website for Google Developer Groups On-Campus at SKNCOE, providing a central public hub for chapter activities and community initiatives.",
        },
        {
          heading: "Website sections",
          type: "list",
          items: [
            "Events timeline and chapter session highlights",
            "Core Team directory and chapter leadership",
            "Featured chapter Projects",
            "Community Partners & Sponsors showcase",
          ],
        },
        {
          heading: "Collaboration",
          type: "text",
          inSide: true,
          body: "Developed collaboratively within the Google Developer Groups On-Campus SKNCOE chapter team.",
        },
        {
          heading: "My contribution",
          type: "text",
          roleHighlight: true,
          inSide: true,
          body: "Santosh's Contribution: Backend Development",
        },
      ],
      sideHeading: null,
    },
  ],
  portrait: {
    src: "./assets/portrait-hero.jpg",
    naturalWidth: 1024,
    naturalHeight: 576,
    // Subject face horizontal fraction inside portrait photo (center of nose/eyes)
    faceAnchorX: 0.588,
    // Target placement inside 1775:785 shard mosaic matching refined central junction
    bannerCenterX: 0.676,
    offsetYFraction: -0.022,
    heightScale: 1.024,
  },
};
