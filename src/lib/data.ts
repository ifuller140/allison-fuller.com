export type Tag = "Film & TV" | "Entertainment & Brand" | "Content & Social" | "Business & Systems";

export interface Project {
  id: string;
  title: string;
  /** Organization name for the Experience list */
  org?: string;
  tags: Tag[];
  /**
   * 1 = flagship case study, 2 = supporting case study (both shown on the Work page),
   * 3 = short item (listed under "More Work" / "Experience", no full case study)
   */
  tier: 1 | 2 | 3;
  /** One-line summary shown on cards and at the top of the case study */
  description: string;
  /** Fallback text for pages without case-study sections */
  fullDescription: string;
  thumbnail: string;
  images: string[];
  /** Embed URL (e.g. https://www.youtube-nocookie.com/embed/ID) */
  videoUrl?: string;
  mediaType?: "image" | "video" | "slideshow";
  date: string;
  client?: string;
  role: string;
  /** Collaborators and credits, e.g. "Co-created with …" */
  credits?: string[];
  tools: string[];
  /** Case-study sections */
  challenge?: string;
  whatIDid?: string[];
  /** Optional second group of "what I did" bullets with its own heading */
  whatIDid2?: { heading: string; items: string[] };
  results?: string[];
  /** Show this item in the homepage Experience list (roles, not class projects) */
  experience?: boolean;
}

export const projects: Project[] = [
  {
    id: "zero-gravity-media",
    org: "Zero Gravity Media",
    title: "Zero Gravity Media",
    tags: ["Film & TV", "Business & Systems"],
    tier: 1,
    description:
      "At an independent film and TV studio, I work on both sides of the business: developing projects on the creative slate, and building the systems the studio runs on.",
    fullDescription: "",
    thumbnail: "/work/zgm/01.jpg",
    images: ["/work/zgm/01.jpg"],
    mediaType: "image",
    date: "June 2026 – Present",
    client: "Zero Gravity Media, New York",
    role: "Business Operations & Marketing Intern",
    tools: ["Script Coverage", "Pitch Decks", "Airtable", "Claude Code", "Product Specs"],
    challenge:
      "ZGM had a 108-page vision for how every department should operate, two shows in production at once, and a growing development slate, but no working system tying it together. Due dates were re-typed by hand every time a schedule shifted, and pitch decks existed in conflicting versions across the company.",
    whatIDid: [
      "Wrote script coverage and story analysis on 15+ scripts, books, stage plays and pitch materials, including full character and scene breakdowns and casting research for shows in development",
      "Created and refined pitch decks, one-sheets and company materials for projects and strategic partners",
    ],
    whatIDid2: {
      heading: "Studio operations",
      items: [
        "Designed and built the studio's Airtable production management system from the 108-page strategy document: the database structure, 5 automations, and a scheduling engine where moving one date automatically updates every task that depends on it",
        "Wrote a 100+ section reference manual for the system, and found and fixed three kinds of live data bugs along the way",
        "Built a live-data executive dashboard prototype that helped align an outside development firm on what the studio's production platform should be",
        "Wrote the full product spec for a show-budgeting tool (benchmarking against past shows, tiered permissions, automatic union fringe-rate calculations) and started building it",
        "Reorganized the studio's entire pitch deck library into one current source of truth",
        "Researched and built a strategy deck making the case for outsourcing social media to a third-party team",
      ],
    },
    results: [
      "The production system is in daily use across two concurrent shows, and an outside systems consultant independently validated it",
    ],
    experience: true,
  },
  {
    id: "here-i-am-podcast",
    org: "Here I Am with Shai Davidai (podcast)",
    title: "Here I Am with Shai Davidai",
    tags: ["Content & Social", "Film & TV"],
    tier: 1,
    description:
      "I helped produce and market a weekly civil-rights podcast, turning each long-form interview into short videos, carousels and posts across five platforms.",
    fullDescription: "",
    thumbnail: "/work/here-i-am/01.jpg",
    images: ["/work/here-i-am/01.jpg", "/work/here-i-am/02.jpg", "/work/here-i-am/03.jpg"],
    mediaType: "slideshow",
    date: "October 2023 – July 2026",
    client: "Produced by Adamit Productions / FEED Agency",
    role: "Associate Producer & Social Media Manager",
    tools: ["YouTube", "Spotify", "Instagram", "TikTok", "Canva", "Metricool"],
    challenge:
      "A weekly interview show lives or dies by what happens after the episode drops. Each hour-long conversation had to become content that works on YouTube, Spotify, RSS, Instagram and TikTok, every single week, without losing what the guest actually meant.",
    whatIDid: [
      "Ran the post-production pipeline: uploads to YouTube, Spotify and RSS, titles, captions, and SEO-optimized descriptions",
      "Cut shorts and teasers and designed Instagram carousels for each guest, using the show's thumbnail formula",
      "Pulled quotes straight from transcripts, and pushed back when a summary misrepresented a guest's argument",
      "Built the show's content tracker (one row per piece of content) for the Season 7 rollout",
      "Wrote monthly cross-platform performance reports for the team",
    ],
    results: [
      "61,367 followers across platforms and 473,241 views and streams in a single month (Jan 15 – Feb 15, 2026)",
      "Instagram grew from ~20K to 28.3K followers",
      "Top short that month: 106K+ views",
    ],
    experience: false,
  },
  {
    id: "shutter-failure",
    title: "Shutter Failure",
    tags: ["Film & TV"],
    tier: 1,
    description:
      "After buying faulty SD cards for his 100-person event, a student has to go back to a difficult student affairs board and win more funding.",
    fullDescription: "",
    thumbnail: "/work/shutter-failure/04.jpg",
    images: [
      "/work/shutter-failure/01.jpg",
      "/work/shutter-failure/02.jpg",
      "/work/shutter-failure/03.jpg",
      "/work/shutter-failure/04.jpg",
      "/work/shutter-failure/05.jpg",
    ],
    videoUrl: "https://www.youtube-nocookie.com/embed/4z_xIt0Yr5M",
    mediaType: "video",
    date: "Fall 2025",
    client: "FILM 110A Film Production, Brandeis",
    role: "Co-creator & Producer",
    credits: ["Co-created with Vaughn Simeonov", "Edited by Darwin Sasso"],
    tools: ["Production", "Shot Lists", "Casting & Scheduling", "Sony FX6"],
    whatIDid: [
      "Partnered with Vaughn to take the script from development through production",
      "Produced and shot the main shoot plus two pickup days, shooting extra coverage so the editors had more angles to work with",
      "Coordinated an 8-person cast and reshot scenes when the first footage came back blurry",
      "Handed off a full shot list, script and footage package to the editing team",
    ],
    results: ["Completed and screened at the class's final screening (Dec 2025)"],
  },
  {
    id: "infinity-song-paper-planes",
    org: "Roc Nation",
    title: "Infinity Song x Paper Planes",
    tags: ["Entertainment & Brand"],
    tier: 1,
    description:
      "A cross-brand campaign connecting two parts of the Roc Nation family: one of its artists, the band Infinity Song, and Paper Planes, its NYC streetwear brand.",
    fullDescription: "",
    thumbnail: "/work/infinity-song/01.jpg",
    images: [
      "/work/infinity-song/01.jpg",
      "/work/infinity-song/02.jpg",
      "/work/infinity-song/03.jpg",
      "/work/infinity-song/04.jpg",
      "/work/infinity-song/05.jpg",
      "/work/infinity-song/06.jpg",
    ],
    mediaType: "slideshow",
    date: "Summer 2025",
    client: "Roc Nation",
    role: "Digital Marketing & Strategy Intern",
    credits: ["Co-created with Adriana Garris", "Capsule collection designed by Adriana Garris"],
    tools: ["Campaign Strategy", "Social Strategy", "Content Calendars", "Adobe Premiere Pro"],
    challenge:
      "Infinity Song (815K Instagram followers) had a growing, culturally engaged audience, but its merch didn't match its look. Paper Planes (202K Instagram followers) wanted to reach younger fans and more women. Both sat under Roc Nation, yet neither was reaching the other's audience.",
    whatIDid: [
      "Built the strategy: blend Paper Planes' streetwear with Infinity Song's vintage-soul style, so that each brand's audience discovers the other",
      "Shaped the campaign around a capsule collection (button-down, denim jacket, vintage cap and collectible keychain) designed by Adriana Garris",
      "Planned a 4-week rollout: \"clue up the collab\" teaser posts, influencer seeding, a TikTok/IG Shop launch, an early-bird giveaway, an in-store meet & greet and a pop-up window display",
      "Separately, filmed and edited social content for Paper Planes that averaged 2,000+ views per video",
    ],
    results: [
      "A concept pitch, developed as a strategy exercise during the internship and presented to the Roc Nation and Paper Planes team. It shows how I'd take a campaign from idea through to a full rollout plan.",
    ],
    experience: true,
  },
  {
    id: "adamit-feed-agency",
    org: "Adamit Productions / FEED Agency",
    title: "Adamit Productions / FEED Agency",
    tags: ["Content & Social", "Entertainment & Brand"],
    tier: 1,
    description:
      "For almost three years I ran social media strategy for a production company and its sister brands, growing them to 60K+ combined followers and 200K+ monthly views.",
    fullDescription: "",
    thumbnail: "/work/adamit/01.jpg",
    images: ["/work/adamit/01.jpg", "/work/adamit/02.jpg", "/work/adamit/03.jpg"],
    mediaType: "slideshow",
    date: "October 2023 – July 2026",
    client: "Adamit Productions / FEED Agency, Hackensack, NJ",
    role: "Social Media & Digital Marketing Manager",
    tools: ["Metricool", "Manychat", "Canva", "Google Ads", "Mailchimp", "WordPress"],
    challenge:
      "One production company, four brands (including a creative agency and a weekly podcast), each with its own audience and voice, and no single playbook tying them together. The team needed to know what was working, what each brand should sound like, and where to spend effort.",
    whatIDid: [
      "Built and ran social strategy across all four brands: content planning, posting, and community growth",
      "Designed a comprehensive branding guide that gave the company and its subsidiary brands one cohesive message and visual identity",
      "Created data-driven analytics reports every two weeks, breaking down performance by post, format and platform, plus best practices and inspiration for the next cycle",
      "Researched paid advertising platforms, SEO content blogging and brand partnership opportunities",
      "Brought the podcast's audience into the mix (see Here I Am), which became the agency's biggest growth story",
    ],
    results: ["60K+ combined followers and 200K+ views per month across the four brands"],
    experience: true,
  },
  {
    id: "bento",
    org: "Bento",
    title: "Bento",
    tags: ["Business & Systems"],
    tier: 1,
    description:
      "I co-founded Bento, a meal-planning app for college students plus an analytics dashboard (BentoPulse) to help dining halls cut food waste.",
    fullDescription: "",
    thumbnail: "/work/bento/01.jpg",
    images: [
      "/work/bento/01.jpg",
      "/work/bento/02.jpg",
      "/work/bento/03.jpg",
      "/work/bento/04.jpg",
      "/work/bento/05.jpg",
    ],
    mediaType: "slideshow",
    date: "March 2026 – November 2026",
    client: "Bento",
    role: "Co-founder · Business, Operations & Marketing Lead",
    credits: ["With Abigail Resheff (Founder & Technical Lead)"],
    tools: ["Market Research", "Pricing Strategy", "Pitch Decks", "Brand & Marketing"],
    challenge:
      "A 5,000-student school wastes about $825K of food a year, and 80% of the dining admins we interviewed had no data on what students actually eat. Students pay for that waste through meal plans.",
    whatIDid: [
      "Shaped the business model: a base fee plus 25% of the savings BentoPulse measures, so schools only pay more when they save more",
      "Sized the market at $93M/year across 2,384 four-year colleges",
      "Led Bento's student research: a study of 83 survey responses and 8 in-depth interviews on how students eat in dining halls and what they need from a meal-planning tool",
      "Built the pitch decks for competitions and for the Brandeis Dining pilot proposal",
      "Owned Bento's brand, marketing and LinkedIn presence",
    ],
    results: [
      "Finalists in our first pitch competition (Apr 2026)",
      "60+ beta users, and a network of 20 potential clients",
      "Set up a research partnership, and opened talks with our first clients about bringing Bento into college dining halls",
    ],
    experience: true,
  },

  // ---- Tier 3: short items ----
  {
    id: "paramount-skydance",
    title: "Paramount Skydance: Should They Buy Warner Bros.?",
    tags: ["Business & Systems", "Film & TV"],
    tier: 3,
    description:
      "A strategy case study on Paramount Skydance's acquisition of Warner Bros. Discovery, covering the industry landscape, whether they can afford it (about $87B gross debt after the deal), and what has to go right for it to work.",
    fullDescription: "",
    thumbnail: "/work/paramount/01.jpg",
    images: ["/work/paramount/01.jpg"],
    date: "December 2026",
    client: "BUS 160 Competitive Strategy, Brandeis",
    role: "Strategy Case Study",
    credits: ["With Naomi Ihueze and Blen Ketema"],
    tools: [],
  },
  {
    id: "nike-digital-transformation",
    title: "Nike Digital Transformation",
    tags: ["Business & Systems"],
    tier: 3,
    description:
      "Selected as 1 of 40 students for a competitive consulting program. Capstone: a digital transformation strategy for Nike, benchmarked against LEGO, IKEA and Starbucks.",
    fullDescription: "",
    thumbnail: "/work/nike/01.jpg",
    images: ["/work/nike/01.jpg", "/work/nike/02.jpg"],
    date: "Sept – Oct 2025",
    client: "Brandeis × Possible Consulting Career Accelerator",
    role: "Consulting Capstone",
    tools: [],
  },
  {
    id: "manginah",
    org: "Manginah A Cappella",
    title: "Manginah A Cappella",
    tags: ["Content & Social"],
    tier: 3,
    description:
      "President of Brandeis's Manginah a cappella group. Previously Communications Coordinator (from May 2025), running the group's social media.",
    fullDescription: "",
    thumbnail: "",
    images: [],
    date: "September 2026 – Present",
    client: "Manginah A Cappella, Brandeis",
    role: "President",
    tools: [],
    experience: true,
  },
  {
    id: "brandeis-filmmakers-association",
    org: "Brandeis Filmmakers Association",
    title: "Brandeis Filmmakers Association",
    tags: ["Film & TV"],
    tier: 3,
    description: "Founding a student-led, pre-professional film club, currently going through campus recognition.",
    fullDescription: "",
    thumbnail: "",
    images: [],
    date: "Fall 2026 – Present",
    client: "Brandeis Filmmakers Association",
    role: "Founder",
    tools: [],
    experience: true,
  },
  {
    id: "accounting-ta",
    org: "Brandeis University",
    title: "Financial Accounting Teaching Assistant",
    tags: ["Business & Systems"],
    tier: 3,
    description: "Support 40 students through weekly recitations, office hours and grading.",
    fullDescription: "",
    thumbnail: "",
    images: [],
    date: "January 2026 – Present",
    client: "Brandeis University",
    role: "Financial Accounting Teaching Assistant",
    tools: [],
    experience: true,
  },
  {
    id: "camp-nesher-theater",
    org: "Camp Nesher",
    title: "Camp Nesher Theater Productions",
    tags: ["Entertainment & Brand"],
    tier: 3,
    description: "Assistant Theater Director managing 2–3 productions per summer with 100+ performers.",
    fullDescription:
      "Served as Assistant Theater Director at Camp Nesher for three summers (2022-2024), producing 2-3 theater performances each summer with 100+ campers aged 9-15 per production. Assisted with organizing and leading rehearsals, choreographing dance routines, writing scripts, and constructing props and sets. Developed and taught a daily improv theater curriculum for campers.",
    thumbnail: "",
    images: [],
    date: "Summers 2022–2024",
    client: "Camp Nesher",
    role: "Assistant Theater Director",
    tools: [],
    experience: true,
  },
];

export const tags: Tag[] = ["Film & TV", "Entertainment & Brand", "Content & Social", "Business & Systems"];

export const getWorkProjects = () => projects.filter((p) => p.tier <= 2);

/** Short project items (no full case study) shown under "More Work" */
export const getMoreWork = () => projects.filter((p) => p.tier === 3 && p.images.length > 0);

/** Roles shown in the homepage Experience list */
const experienceOrder = [
  "zero-gravity-media",
  "manginah",
  "brandeis-filmmakers-association",
  "accounting-ta",
  "bento",
  "adamit-feed-agency",
  "infinity-song-paper-planes",
  "camp-nesher-theater",
];
export const getExperienceItems = () =>
  experienceOrder
    .map((id) => projects.find((p) => p.id === id))
    .filter((p): p is Project => !!p && !!p.experience);

export const getProjectsByTag = (tag: Tag) => getWorkProjects().filter((p) => p.tags.includes(tag));

export const getProjectById = (id: string) => projects.find((p) => p.id === id);
