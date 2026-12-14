export const site = {
  url: "https://farrukh-rasool-portfolio.vercel.app",
  name: "Farrukh Rasool",
  email: "farrukhrasool112@gmail.com",
  github: "https://github.com/farrukhras",
  linkedin: "https://www.linkedin.com/in/farrukh-rasool/",
  cv: "/Farrukh_Rasool_CV.pdf",
  location: "Lahore, Pakistan",
  description:
    "Full-stack engineer (Angular, Ruby on Rails, React, Next.js, AWS) building AI-powered safety features for commercial fleets at Motive. Previously technical lead on a medical claims and finance platform. Open to full-time roles and freelance projects.",
};

export const stats = [
  { value: 5, suffix: "+", label: "years shipping production web apps" },
  { value: 2, suffix: "M+", label: "users on the product I work on at Motive" },
  { value: 500, suffix: "K+", label: "claims on the platform I led at Vistoria" },
  { value: 40, suffix: "%", label: "faster safety test suite, 14.5 to 8.5 min" },
];

export type Job = {
  company: string;
  role: string;
  period: string;
  place: string;
  points: string[];
  tech: string[];
};

export const experience: Job[] = [
  {
    company: "Motive",
    role: "Software Engineer (L4), Full Stack",
    period: "Dec 2024 – Present",
    place: "Lahore, Pakistan",
    points: [
      "Own AI-powered safety features for commercial fleets end to end, from the API contract and data backfill to the admin screens fleet managers use, across Angular, Rails and AWS.",
      "Led the frontend of the AI Driver Fatigue Index: alert settings at company, group and vehicle level, and an event view that groups microsleep and yawning signals into one fatigue event.",
      "Replaced legacy privacy-mode logic with user-based permission checks for Driver-Facing Privacy Mode, and replaced one broad coaching permission with role-specific ones. Shipped behind a feature flag with a backend backfill, so existing fleets kept their access.",
      "Built the frontend for Confidential Safety Events across reports, the fleet map, event pages and summaries, including a separate permission to download confidential media.",
      "Designed API-driven behavior settings: each AI behavior describes its own type, labels and flags, so a new behavior needs no frontend settings work.",
      "Built server-driven event-detail layouts in the Rails API so the mobile Fleet App renders new safety event types with no app release, and shipped Pedestrian Warning alert settings and Custom Event Tags using independent Statsig flags for decoupled rollouts.",
      "Fixed duplicate and missing alerts across email, SMS and WhatsApp, added delivery instrumentation, and root-caused a recurring AWS Lambda failure, cutting a bad message's blast radius from ~180 errors to 5.",
      "Cut a safety test-automation suite from ~14.5 to ~8.5 minutes (~40%), fixed tests that passed silently when email was down, and wrote API and browser tests for AI safety events.",
      "On-call for frontend and backend, with written root cause analyses and handoffs, plus code reviews and sprint planning with teams across the US, Canada, India and Pakistan.",
    ],
    tech: ["Angular", "TypeScript", "Ruby on Rails", "PostgreSQL", "AWS Lambda", "SQS", "Statsig", "Datadog"],
  },
  {
    company: "Vistoria Systems",
    role: "Technical Lead",
    period: "Apr 2024 – Dec 2024",
    place: "Remote, part-time",
    points: [
      "Led technical delivery of a medical insurance claims and finance platform for a health-insurance client: claims entry, OCR intake, vetting, medical review, manager approval, payments and reporting, over 500K+ claims.",
      "Worked directly with the client's Head of IT and business analysts, turning requirements into specs, Jira tickets and releases.",
      "Built a finance module on top of the claims platform: payment requests, bank-statement matching and payables ageing.",
      "Engineered Next.js frontends for an HR Management System and a Claims Management System: leave, attendance, onboarding, performance reviews with a custom form builder, and payroll.",
    ],
    tech: ["Laravel", "React", "Next.js", "TypeScript", "MySQL", "AWS S3", "React Query", "AG Grid"],
  },
  {
    company: "Educative, Inc.",
    role: "Team Lead, previously Senior Project Developer",
    period: "Apr 2021 – Dec 2024",
    place: "Lahore, Pakistan",
    points: [
      "Led and mentored a team of 4 engineers in the Projects vertical, running performance reviews and training plans.",
      "Owned the full lifecycle (idea, architecture, deployment) of standalone full-stack projects, mainly React and MERN.",
      "Ran code reviews and wrote technical documentation that sped up learner-content creation for content engineers.",
      "Proposed and ran brainstorming for project ideas tied to real-world problems, balancing technical accuracy with practical impact.",
    ],
    tech: ["React", "Node.js", "Express", "MongoDB"],
  },
  {
    company: "Speakfluent.ca",
    role: "Software Engineer",
    period: "Aug 2023 – Apr 2024",
    place: "Toronto, Canada (remote)",
    points: [
      "Built an admin dashboard in Next.js and Supabase that lets 12 employees manage daily activity and appointments for 10,000+ users.",
      "Added Redux state for personalised employee views, role-based routing, and a payment and package-tracking dashboard.",
    ],
    tech: ["Next.js", "Supabase", "Redux"],
  },
];

export const stack = [
  {
    title: "Frontend",
    items: ["Angular", "React", "Next.js", "TypeScript", "Redux", "React Query", "Tailwind CSS", "MUI", "AG Grid"],
  },
  {
    title: "Backend & cloud",
    items: ["Ruby on Rails", "Laravel", "Node.js", "Express", "REST APIs", "AWS Lambda", "SQS", "S3", "PostgreSQL", "MySQL", "MongoDB", "Supabase"],
  },
  {
    title: "Languages",
    items: ["JavaScript", "TypeScript", "Ruby", "PHP", "Python", "SQL"],
  },
  {
    title: "How I work",
    items: ["Technical design docs", "Feature flags (Statsig)", "Datadog", "Snowflake", "On-call & incident response", "Root-cause analysis", "Code review", "Agile / Scrum", "Figma", "Git"],
  },
];

export type Project = {
  name: string;
  blurb: string;
  tags: string[];
  code: string;
  demo?: string;
  badge?: string;
};

export const projects: Project[] = [
  {
    name: "PianoTunesAR",
    blurb:
      "AR mobile app that calibrates and projects recorded YouTube piano videos over a physical piano, so learners map the video straight onto the keys.",
    tags: ["Unity", "EasyAR"],
    code: "https://github.com/farrukhras/PianoTunesAR",
    badge: "1st place, Wallifornia MusicTech Hackathon 2020",
  },
  {
    name: "3D Tic Tac Toe",
    blurb: "A playable 3D game built with Three.js and React Three Fiber: camera, lights, a 3x3 grid and sphere and cube pieces.",
    tags: ["React", "Three.js", "R3F"],
    code: "https://github.com/farrukhras/3D-Tic-Tac-Toe-Game",
  },
  {
    name: "E-commerce store with Stripe",
    blurb: "Cart and checkout with a Node/Express server that processes Stripe payments. Products load from the Fake Store API.",
    tags: ["React", "Node.js", "Stripe"],
    code: "https://github.com/farrukhras/E-Commerce-Store-with-Stripe-API",
  },
  {
    name: "Image sharing app",
    blurb: "Authentication, image posts, follow and unfollow, and real-time chat over Socket.IO, backed by a REST API.",
    tags: ["React", "Express", "MongoDB", "Socket.IO"],
    code: "https://github.com/farrukhras/Image-Sharing-App",
  },
  {
    name: "Co-curricular activities system",
    blurb: "Platform for a university office with a customisable task manager, a form maker with logical components, a request panel and a society dashboard.",
    tags: ["React", "Express", "MongoDB"],
    code: "https://github.com/farrukhras/CMS",
  },
  {
    name: "SafarNama",
    blurb: "Gamified AR app with 3D exhibits and quizzes that teaches children Pakistan's heritage. Backed by 20+ interviews, focus groups and prototypes.",
    tags: ["Unity", "AR", "User research"],
    code: "https://github.com/farrukhras/SafarNama",
  },
];

export const services = [
  {
    title: "Full-stack web apps",
    text: "From idea to production: React, Next.js or Angular on the front, Rails, Laravel or Node behind it, deployed with a sane release process.",
  },
  {
    title: "Internal tools & dashboards",
    text: "Admin panels, role-based access, approval workflows, reporting. The unglamorous software a business actually runs on.",
  },
  {
    title: "Permissions & privacy logic",
    text: "Who can see what, enforced consistently across screens, APIs and reports, with a rollout plan that does not break existing users.",
  },
  {
    title: "Reliability & speed audits",
    text: "Incident root-cause analysis, retry and alerting design, and slow test suites or pages turned into measured improvements.",
  },
];
