export interface ProjectPlaceholder {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  liveUrl: string;
  caseStudySummary: string;
  deliverables: string[];
  layoutVariant: "editorial-split" | "dark-monolith" | "poster-curtain";
  isPlaceholder: true;
}

export interface TechnologyNode {
  id: string;
  name: string;
  layer: "Interface" | "Architecture" | "Foundation";
  codeLine: string;
  description: string;
  links: string[];
  coords: { x: number; y: number };
}

export const PORTFOLIO_DATA = {
  concept: "BEHIND EVERY LINE OF CODE IS A CREATIVE MIND.",
  profile: {
    name: "MEHVISH BHATTI",
    subtitle: "WEB DEVELOPER / DIGITAL CREATOR",
    headline: "I DON'T JUST BUILD WEBSITES. I CREATE DIGITAL EXPERIENCES.",
    intro:
      "Transforming ideas into interactive, functional, and visually engaging digital experiences.",
    availability: "Available for Opportunities",
    portraitSrc: "/images/mehvish-studio-portrait.jpg",
    aboutCopy:
      "I'm Mehvish Bhatti, a Web Developer passionate about turning creative ideas into functional digital experiences. I combine modern technologies, thoughtful design, and problem-solving to build websites that are engaging, responsive, and performance-focused.",
  },
  technologies: [
    {
      id: "react",
      name: "React.js",
      layer: "Interface",
      codeLine: "const Mind = () => <InteractiveSurface />;",
      description: "Component-driven interfaces with fluid state and precision rendering.",
      links: ["Next.js", "JavaScript", "CSS3"],
      coords: { x: 20, y: 24 },
    },
    {
      id: "nextjs",
      name: "Next.js",
      layer: "Interface",
      codeLine: "export const dynamic = 'force-static';",
      description: "Production React architecture built for speed, routing, and SEO.",
      links: ["React.js", "JavaScript", "HTML5"],
      coords: { x: 52, y: 18 },
    },
    {
      id: "javascript",
      name: "JavaScript",
      layer: "Foundation",
      codeLine: "document.addEventListener('scroll', choreograph);",
      description: "Interactive logic, DOM choreography, and asynchronous workflows.",
      links: ["React.js", "Next.js", "HTML5", "CSS3"],
      coords: { x: 82, y: 28 },
    },
    {
      id: "laravel",
      name: "Laravel",
      layer: "Architecture",
      codeLine: "Route::get('/experience', [CraftController::class, 'show']);",
      description: "Expressive server-side architecture, APIs, and structured data.",
      links: ["PHP", "JavaScript", "HTML5"],
      coords: { x: 22, y: 54 },
    },
    {
      id: "php",
      name: "PHP",
      layer: "Architecture",
      codeLine: "<?php declare(strict_types=1);",
      description: "Reliable backend engine powering Laravel and custom WordPress.",
      links: ["Laravel", "WordPress", "Elementor"],
      coords: { x: 50, y: 50 },
    },
    {
      id: "wordpress",
      name: "WordPress",
      layer: "Architecture",
      codeLine: "add_theme_support('custom-editorial-blocks');",
      description: "Custom CMS platforms tailored for editorial control and scale.",
      links: ["PHP", "Elementor", "CSS3"],
      coords: { x: 80, y: 56 },
    },
    {
      id: "elementor",
      name: "Elementor",
      layer: "Interface",
      codeLine: ".elementor-canvas { grid-template: editorial; }",
      description: "Bespoke visual page systems with custom styling and responsiveness.",
      links: ["WordPress", "CSS3", "HTML5"],
      coords: { x: 26, y: 82 },
    },
    {
      id: "html5",
      name: "HTML5",
      layer: "Foundation",
      codeLine: "<main aria-label='Digital Experience'>",
      description: "Semantic, accessible document structure for modern browsers.",
      links: ["CSS3", "JavaScript", "Next.js"],
      coords: { x: 54, y: 84 },
    },
    {
      id: "css3",
      name: "CSS3",
      layer: "Foundation",
      codeLine: "clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);",
      description: "Editorial grids, custom masking, fluid type, and motion timing.",
      links: ["HTML5", "React.js", "Elementor"],
      coords: { x: 82, y: 82 },
    },
  ] satisfies TechnologyNode[],
  projects: [
    {
      id: "project-01",
      index: "01",
      title: "Project 01 — [Editable Project Title]",
      category: "Editable Showcase • Next.js / React",
      description:
        "Editable placeholder for your flagship web experience. Replace with your real project overview, design challenge, and technical execution.",
      technologies: ["Next.js", "React.js", "CSS3"],
      liveUrl: "#contact",
      caseStudySummary:
        "Editable case study details. Swap in your real project story, screenshots, and live URL in src/data/portfolio.ts.",
      deliverables: [
        "[Editable Deliverable 01]",
        "[Editable Deliverable 02]",
        "[Editable Deliverable 03]",
      ],
      layoutVariant: "editorial-split",
      isPlaceholder: true,
    },
    {
      id: "project-02",
      index: "02",
      title: "Project 02 — [Editable Project Title]",
      category: "Editable Showcase • Laravel / PHP",
      description:
        "Editable placeholder for a full-stack Laravel & PHP build. Replace with your real project overview, architecture notes, and live link.",
      technologies: ["Laravel", "PHP", "JavaScript", "HTML5"],
      liveUrl: "#contact",
      caseStudySummary:
        "Editable case study details. Replace with your actual Laravel or custom backend web application details.",
      deliverables: [
        "[Editable Deliverable 01]",
        "[Editable Deliverable 02]",
        "[Editable Deliverable 03]",
      ],
      layoutVariant: "dark-monolith",
      isPlaceholder: true,
    },
    {
      id: "project-03",
      index: "03",
      title: "Project 03 — [Editable Project Title]",
      category: "Editable Showcase • WordPress / Elementor",
      description:
        "Editable placeholder for a custom WordPress & Elementor experience. Replace with your real website redesign or custom build.",
      technologies: ["WordPress", "Elementor", "CSS3"],
      liveUrl: "#contact",
      caseStudySummary:
        "Editable case study details. Replace with your actual WordPress / Elementor project details and live URL.",
      deliverables: [
        "[Editable Deliverable 01]",
        "[Editable Deliverable 02]",
        "[Editable Deliverable 03]",
      ],
      layoutVariant: "poster-curtain",
      isPlaceholder: true,
    },
  ] satisfies ProjectPlaceholder[],
  experiences: [
    {
      id: "digisink",
      company: "Digisink",
      role: "Web Developer",
      type: "Full-time",
      period: "Jul 2026 - Present · 6 mos",
      location: "On-site",
      focus: "Web Application Development and WebDev",
      isCurrent: true,
    },
    {
      id: "cyber-advance",
      company: "Cyber Advance Solutions",
      role: "Junior Web Developer",
      type: "Full-time",
      period: "Aug 2025 - Jul 2026 · 1 yr",
      location: "Lahore, Punjab, Pakistan",
      focus: "Full-time Web Development",
      isCurrent: false,
    },
    {
      id: "webo",
      company: "Webo",
      role: "WordPress Developer",
      type: "Internship",
      period: "Jul 2024 - Sep 2024 · 3 mos",
      location: "Gulberg, Lahore, Pakistan · On-site",
      focus: "WordPress Development",
      isCurrent: false,
    },
  ],
  /**
   * EDITABLE TESTIMONIALS PLACEHOLDERS
   * Replace with real client or colleague reviews when ready.
   */
  testimonials: [
    {
      id: "testimonial-01",
      quote:
        "Editable testimonial placeholder. Replace this quote with feedback from a client or team lead about your web development, UI quality, and communication.",
      name: "[Client / Colleague 01]",
      role: "[Role / Company]",
      initials: "01",
    },
    {
      id: "testimonial-02",
      quote:
        "Editable testimonial placeholder. Share a review highlighting your React.js, Next.js, Laravel, or WordPress delivery and attention to detail.",
      name: "[Client / Colleague 02]",
      role: "[Role / Company]",
      initials: "02",
    },
    {
      id: "testimonial-03",
      quote:
        "Editable testimonial placeholder. Add a real client recommendation about website performance, responsiveness, and problem-solving.",
      name: "[Client / Colleague 03]",
      role: "[Role / Company]",
      initials: "03",
    },
  ],
  contact: {
    headline: "LET'S MAKE SOMETHING THAT MATTERS.",
    email: "mehvishbhatti934@gmail.com",
    phone: "+92 314 4324708",
    location: "Lahore, Punjab, Pakistan",
    linkedinUrl: "#contact", // Replace with your LinkedIn profile URL
    linkedinLabel: "LinkedIn Profile (Editable URL)",
  },
};
