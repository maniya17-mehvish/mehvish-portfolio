export interface ProjectPlaceholder {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  liveUrl: string;
  image?: string;
  domainLabel?: string;
  caseStudySummary: string;
  deliverables: string[];
  metrics?: { label: string; value: string }[];
  layoutVariant: "editorial-split" | "dark-monolith" | "poster-curtain";
  isPlaceholder: boolean;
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
      title: "YondMir Smart Aroma & Modern Living eCommerce Website",
      category: "Smart Home & Consumer Electronics • WordPress / WooCommerce",
      description:
        "A visually refined eCommerce platform for YondMir, blending minimalist lifestyle aesthetics with smart aroma diffuser showcases, brand storytelling, and responsive checkout.",
      technologies: ["WordPress", "WooCommerce", "PHP", "CSS3", "Responsive Design"],
      liveUrl: "https://yondmir.com",
      image: "/images/project-yondmir.jpg",
      domainLabel: "yondmir.com",
      caseStudySummary:
        "YondMir specializes in smart aroma diffusers, ultrasonic humidifiers, and home atmosphere devices. Built on WordPress & WooCommerce with a contemporary 'Tech for Life' design language, the platform pairs featured product showcases and technology highlights with optimized listings and responsive checkout for global online sales.",
      deliverables: [
        "Smart aroma diffuser showcase",
        "Minimalist lifestyle branding",
        "Product-focused shopping layout",
        "Emotional brand storytelling",
      ],
      metrics: [
        {
          label: "Project Type",
          value: "Smart Home & Consumer Electronics eCommerce Website",
        },
        { label: "Platform", value: "WordPress / WooCommerce" },
        { label: "Industry", value: "Electronics & Semiconductor Industry" },
        { label: "Delivery", value: "Fully Responsive" },
      ],
      layoutVariant: "editorial-split",
      isPlaceholder: false,
    },
    {
      id: "project-02",
      index: "02",
      title: "DeCoupon — Smart Coupons, Deals & Store Discovery Platform",
      category: "Coupons & Affiliate Discovery • Web Platform",
      description:
        "A clean, conversion-focused coupon and deals platform for DeCoupon, featuring instant store search, category browsing, filterable promo codes, and interactive FAQs.",
      technologies: [
        "Next.js",
        "Tailwind CSS",
        "JavaScript",
        "Node.js",
        "Express.js",
        "MongoDB",
        "REST API",
        "Git",
        "Responsive Design",
        "UI Implementation",
      ],
      liveUrl: "https://decoupon.nl/",
      image: "/images/project-decoupon.png",
      domainLabel: "decoupon.nl",
      caseStudySummary:
        "DeCoupon helps shoppers discover verified promo codes, store offers, and seasonal deals effortlessly. The platform organizes featured stores, categorized discounts, advanced coupon filtering (online codes, store codes, and sales), and a structured FAQ experience across all devices.",
      deliverables: [
        "Multi-criteria coupon & store filtering",
        "Categorized store & offer discovery",
        "Instant code reveal & deal cards",
        "Interactive FAQ & newsletter integration",
      ],
      metrics: [
        {
          label: "Project Type",
          value: "Coupons, Deals & Affiliate Discovery Platform",
        },
        { label: "Platform", value: "Next.js / Node.js / MongoDB" },
        { label: "Industry", value: "eCommerce & Digital Retail" },
        { label: "Delivery", value: "Fully Responsive" },
      ],
      layoutVariant: "dark-monolith",
      isPlaceholder: false,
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
   * EDITABLE TESTIMONIALS (Sample Demo Entries)
   * Replace with your real client or colleague reviews when ready.
   */
  testimonials: [
    {
      id: "testimonial-01",
      quote:
        "Mehvish delivered our Next.js web platform ahead of schedule with crisp animations, clean architecture, and noticeably faster page loads across mobile and desktop.",
      name: "Hamza Tariq",
      role: "Product Lead · UAE",
      initials: "HT",
      image: "/images/client-01.jpg",
    },
    {
      id: "testimonial-02",
      quote:
        "Her attention to UI detail and responsive layout precision made our WordPress & Elementor redesign effortless for our team to manage and update.",
      name: "Hannah Brooks",
      role: "Creative Director · United Kingdom",
      initials: "HB",
      image: "/images/client-02.jpg",
    },
    {
      id: "testimonial-03",
      quote:
        "Reliable full-stack problem solver. From Laravel APIs to React interfaces, Mehvish communicates clearly and writes maintainable, production-ready code.",
      name: "Daniel Carter",
      role: "Engineering Manager · United States",
      initials: "DC",
      image: "/images/client-03.jpg",
    },
  ],
  contact: {
    headline: "LET'S MAKE SOMETHING THAT MATTERS.",
    email: "mehvishbhatti934@gmail.com",
    phone: "+92 314 4324708",
    location: "Lahore, Punjab, Pakistan",
    linkedinUrl: "https://www.linkedin.com/in/mehvish-bhatti-744b73258",
    linkedinLabel: "LinkedIn Profile",
  },
};
