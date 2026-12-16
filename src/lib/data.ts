export type Tag = "Entertainment & Brand" | "Systems & Product" | "Content & Social";

export interface Project {
  id: string;
  title: string;
  tags: Tag[];
  /** 1 = flagship case study, 2 = supporting case study, 3 = experience-list item (no full case study page surfaced in nav) */
  tier: 1 | 2 | 3;
  description: string;
  fullDescription: string;
  thumbnail: string;
  images: string[];
  videoUrl?: string; // For Film projects
  mediaType?: "image" | "video" | "slideshow"; // Explicit override
  date: string;
  client?: string;
  role: string;
  tools: string[];
  /** Case-study template fields (tier 1 & 2 projects) */
  challenge?: string;
  idea?: string;
  contribution?: string;
  result?: string;
}

export const projects: Project[] = [
  {
    id: "roc-nation-paper-planes",
    title: "Roc Nation x Paper Planes Campaign",
    tags: ["Entertainment & Brand", "Content & Social"],
    tier: 1,
    description: "Cross-brand campaign strategy, content production, and client-systems work for a Roc Nation client.",
    fullDescription: "As a Digital Marketing & Strategy Intern at Roc Nation (Summer 2025), created and presented a cross-brand marketing campaign between the Paper Planes brand and a Roc Nation client. Filmed and edited social content for Paper Planes generating over 2,000 views per video. Curated weekly social media trend reports to assist digital media managers in content planning for clients. Restructured client information databases and automated systems to send timely reminders to key managers.",
    thumbnail: "/placeholder.svg",
    images: ["/placeholder.svg", "/placeholder.svg", "/placeholder.svg", "/placeholder.svg"],
    mediaType: "slideshow",
    date: "Summer 2025",
    client: "Roc Nation / Paper Planes",
    role: "Digital Marketing & Strategy Intern",
    tools: ["Adobe Premiere Pro", "Social Media Analytics", "Content Strategy", "Trend Analysis"],
    challenge: "Paper Planes needed a cross-brand campaign concept built for a Roc Nation client, and the digital media team was re-keying client contact and reminder information by hand every time a schedule changed.",
    idea: "Build and pitch the campaign concept directly, then fix the system behind it — restructure the client information database and automate the reminders that kept managers on schedule.",
    contribution: "Owned the campaign concept end-to-end, from pitch deck to presentation, alongside the weekly trend reports the digital media managers used for content planning. Rebuilt the client database structure and its automated reminder system.",
    result: "Campaign presented to the Roc Nation / Paper Planes team; social content generated 2,000+ views per video; weekly trend reports were adopted into the team's ongoing content-planning process.",
  },
  {
    id: "adamit-productions",
    title: "Adamit Productions — Social Media & Digital Marketing",
    tags: ["Content & Social", "Entertainment & Brand"],
    tier: 1,
    description: "Social strategy and brand systems across 4 brands — 60k+ followers, 200k+ views per month.",
    fullDescription: "As Social Media & Digital Marketing Manager at Adamit Productions (October 2023–Present), develop and manage social media marketing strategies for 4 brands, growing combined audiences to over 60,000 followers and generating 200,000+ views per month. Designed a comprehensive branding guide to streamline and optimize the company's branding strategy, creating cohesive messaging and visual identity across the company and its subsidiary brands. Conduct market research on paid advertising platforms, SEO content blogging, and brand partnerships. Produce bi-monthly data-driven analytics reports to summarize social performance across all four brands.",
    thumbnail: "/placeholder.svg",
    images: ["/placeholder.svg", "/placeholder.svg", "/placeholder.svg", "/placeholder.svg"],
    mediaType: "slideshow",
    date: "October 2023 – Present",
    client: "Adamit Productions",
    role: "Social Media & Digital Marketing Manager",
    tools: ["Metricool", "Manychat", "Google Ads", "Mailchimp", "WordPress", "Canva", "Content Calendars"],
    challenge: "Four brands under one company were posting without a shared visual identity or message, with no repeatable system for turning content into audience growth or revenue.",
    idea: "Design one branding guide that unified messaging and visual identity across all four brands, then build the content, partnership, and reporting systems to run against it consistently.",
    contribution: "Own social strategy for all four brands: content calendars, brand partnerships, paid ad and SEO research, and the bi-monthly analytics reporting that tracks what's working.",
    result: "Combined audiences grew to 60,000+ followers and 200,000+ views per month, with brand partnerships secured and monetization revenue increased across the portfolio.",
  },
  {
    id: "possible-consulting",
    title: "Possible Consulting Capstone Project",
    tags: ["Systems & Product"],
    tier: 3,
    description: "Strategic consulting project simulating real client work and recommendations.",
    fullDescription: "Selected as 1 of 40 students for a competitive consulting program focused on strategic thinking and client strategy. Strengthened skills in market analysis and problem-solving through workshops and case studies. Completed a capstone project simulating real client work and strategic recommendations, applying data-driven insights to business challenges.",
    thumbnail: "/placeholder.svg",
    images: ["/placeholder.svg", "/placeholder.svg"],
    mediaType: "slideshow",
    date: "Sep–Oct 2025",
    client: "Possible Consulting Career Accelerator",
    role: "Consulting Participant",
    tools: ["Market Analysis", "Strategic Planning", "Client Strategy"],
  },
  {
    id: "camp-nesher-theater",
    title: "Camp Nesher Theater Productions",
    tags: ["Entertainment & Brand"],
    tier: 3,
    description: "Assistant Theater Director managing 2-3 productions per summer with 100+ performers.",
    fullDescription: "Served as Assistant Theater Director at Camp Nesher for three summers (2022-2024), producing 2-3 theater performances each summer with 100+ campers aged 9-15 per production. Assisted with organizing and leading rehearsals, choreographing dance routines, writing scripts, and constructing props and sets. Developed and taught a daily improv theater curriculum for campers. Also assisted in the camp's choirs as soprano section leader, learning and teaching music to co-staff and campers.",
    thumbnail: "/placeholder.svg",
    images: ["/placeholder.svg", "/placeholder.svg", "/placeholder.svg"],
    mediaType: "slideshow",
    date: "Summers 2022–2024",
    role: "Assistant Theater Director, Improv Specialist & Counselor",
    tools: ["Directing", "Choreography", "Scriptwriting", "Production Design"],
  },
  {
    id: "brandeis-film-projects",
    title: "Brandeis Film & Media Coursework",
    tags: ["Entertainment & Brand"],
    tier: 3,
    description: "Film, Television & Interactive Media coursework and creative projects.",
    fullDescription: "As a Film, Television & Interactive Media major at Brandeis University, developing skills in video production, storytelling, and media creation. Combining creative filmmaking with marketing expertise to produce compelling content that connects with audiences. Currently building a portfolio of student film work and collaborative projects.",
    thumbnail: "/placeholder.svg",
    images: ["/placeholder.svg"],
    mediaType: "image",
    date: "2024–Present",
    role: "Film Student",
    tools: ["Adobe Premiere Pro", "CapCut", "Video Production"],
  },
  {
    id: "manginah-acapella",
    title: "Manginah Acapella Social Media",
    tags: ["Content & Social"],
    tier: 3,
    description: "Communications and social media presence for Brandeis acapella group.",
    fullDescription: "As Communications Coordinator for Manginah Acapella Group at Brandeis University (May 2025–Present), manage the group's social media presence and create content to promote events and performances. Develop engaging content that showcases the group's performances and builds audience engagement within the Brandeis community.",
    thumbnail: "/placeholder.svg",
    images: ["/placeholder.svg", "/placeholder.svg"],
    mediaType: "image",
    date: "May 2025–Present",
    client: "Manginah Acapella Group",
    role: "Communications Coordinator",
    tools: ["Social Media Management", "Content Creation", "Event Promotion"],
  },
];

export const tags: Tag[] = ["Entertainment & Brand", "Systems & Product", "Content & Social"];

export const getWorkProjects = () => projects.filter((p) => p.tier <= 2);

export const getExperienceProjects = () => projects.filter((p) => p.tier === 3);

export const getProjectsByTag = (tag: Tag) => getWorkProjects().filter((p) => p.tags.includes(tag));

export const getProjectById = (id: string) => projects.find((p) => p.id === id);
