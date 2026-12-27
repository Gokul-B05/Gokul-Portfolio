// Everything the site says about Gokul lives here, so it is easy to keep up to date.
// Sources: his portfolio (Portfolio-V2), resume, GitHub profile and project repo.

export const profile = {
  name: "Gokul B",
  first: "Gokul",
  role: "Java Full Stack Developer",
  city: "Chennai, India",
  email: "tn49.gokul@gmail.com",
  github: "https://github.com/Gokul-B05",
  linkedin: "https://www.linkedin.com/in/gokul-b-78b823378/",
  resume: "https://gokul-b05.github.io/Portfolio-V2/Gokul_Software_Developer_Resume.pdf",
};

export const links = {
  estateLive: "https://realestate-frontend-iple.onrender.com",
  estateRepo: "https://github.com/Gokul-B05/Realestate-management-system",
  folioRepo: "https://github.com/Gokul-B05/Portfolio-V2",
  folioLive: "https://gokul-b05.github.io/Portfolio-V2/",
};

// The gift card. Add ?from=YourName to the link to show it on open.
export const gift = {
  from: "your friend",
  message:
    "You spend your days building things for other people. This one is built just for you. Now go get that job.",
};

export type ProjectId = "estate" | "fashion" | "grades" | "folio";

export type Visual =
  | "home"
  | "flow"
  | "roles"
  | "pipeline"
  | "listings"
  | "fluid"
  | "shop"
  | "crud"
  | "oop"
  | "cube"
  | "ship";

export type Slide = { kicker: string; title: string; body: string; points?: string[]; visual: Visual };

export type Project = {
  id: ProjectId;
  no: string;
  name: string;
  tags: string[];
  live?: string;
  repo?: string;
  slides: Slide[];
};

export const projects: Project[] = [
  {
    id: "estate",
    no: "01",
    name: "Real Estate Management System",
    tags: ["Java 17", "Spring Boot", "React.js", "PostgreSQL", "JWT", "Docker"],
    live: links.estateLive,
    repo: links.estateRepo,
    slides: [
      {
        kicker: "The idea",
        title: "One place to find a home and book a visit.",
        body: "A full-stack property platform. People browse listings, request viewing tours and follow sales through to the transaction.",
        points: ["Listings with multiple images", "Search by keyword, purpose and city", "Visit requests and sale records"],
        visual: "home",
      },
      {
        kicker: "The request path",
        title: "Every click has a clear route.",
        body: "React talks to a Spring Boot API. Controllers stay thin, services hold the rules and Spring Data JPA talks to PostgreSQL.",
        points: ["33 REST endpoints across the controllers", "DTOs keep entities off the wire", "A global exception handler"],
        visual: "flow",
      },
      {
        kicker: "Who can do what",
        title: "Security is part of the design.",
        body: "Sessions are stateless. A JWT filter checks each request, passwords are hashed with BCrypt and method rules decide who may act.",
        points: ["Anyone can browse listings", "Owners approve visits to their property", "Only admins complete a sale"],
        visual: "roles",
      },
      {
        kicker: "Shipping it",
        title: "From a push to a live URL.",
        body: "Docker files for the backend and frontend, a Compose setup with PostgreSQL 16 and a GitHub Actions pipeline that deploys to Render.",
        points: ["Multi-stage builds, non-root Java runtime", "App boots against real PostgreSQL in CI", "Deploy runs only after both builds pass"],
        visual: "pipeline",
      },
      {
        kicker: "It's live",
        title: "Don't take the page's word for it.",
        body: "The demo runs on free hosting, so the server sleeps when idle. The first load can take about a minute. Press retry and the listings arrive.",
        visual: "listings",
      },
    ],
  },
  {
    id: "fashion",
    no: "02",
    name: "Fashion E-Commerce",
    tags: ["HTML5", "Bootstrap", "CSS3"],
    slides: [
      {
        kicker: "The idea",
        title: "A storefront that looks good on any screen.",
        body: "A responsive e-commerce frontend with modern UI components and a fluid grid layout.",
        visual: "shop",
      },
      {
        kicker: "The layout",
        title: "Drag it. Watch it reflow.",
        body: "A fluid grid lets products rearrange themselves instead of shrinking until nobody can read them. Try the slider.",
        visual: "fluid",
      },
    ],
  },
  {
    id: "grades",
    no: "03",
    name: "Student Grade System",
    tags: ["Java", "MySQL", "OOP"],
    slides: [
      {
        kicker: "The idea",
        title: "Student records, kept in order.",
        body: "A Java system for managing student records with full create, read, update and delete operations.",
        visual: "crud",
      },
      {
        kicker: "The craft",
        title: "Built on object-oriented basics.",
        body: "Object-oriented principles shape the code, MySQL holds the records, and each operation does one clear job.",
        visual: "oop",
      },
    ],
  },
  {
    id: "folio",
    no: "04",
    name: "Portfolio Website",
    tags: ["HTML5", "CSS3", "JavaScript", "Git"],
    live: links.folioLive,
    repo: links.folioRepo,
    slides: [
      {
        kicker: "The idea",
        title: "A first home on the web, built from scratch.",
        body: "A responsive portfolio written in HTML, CSS and JavaScript with no framework, with clean structure and care for performance.",
        visual: "cube",
      },
      {
        kicker: "The extra mile",
        title: "3D touches, then iterate.",
        body: "3D UI elements make it feel interactive. I tracked it with Git and GitHub and kept exploring improvements on my own.",
        visual: "ship",
      },
    ],
  },
];

export const path = [
  {
    org: "Freelance",
    mono: "FL",
    tone: "bg-accent text-white",
    role: "Developer & learner",
    text: "Building modern web solutions and going deeper into Spring Boot and React.",
    date: "Now",
    now: true,
  },
  {
    org: "Login360, Chennai",
    mono: "L3",
    tone: "bg-java text-white",
    role: "Java Full Stack Development",
    text: "Certified in Java full stack development.",
    date: "Feb 2026",
  },
  {
    org: "Rajah Serfoji Govt. College",
    mono: "RS",
    tone: "bg-ink text-white",
    role: "B.Sc. Computer Science",
    text: "Thanjavur, under Bharathidasan University. Computer science foundations and object-oriented programming. CGPA 7.5/10.",
    date: "2022 – 2025",
  },
  {
    org: "NASSCOM · PMKVY",
    mono: "NS",
    tone: "bg-leaf text-white",
    role: "Application Developer, Web & Mobile",
    text: "NSQF Level 5 certification.",
    date: "Aug 2024",
  },
  {
    org: "St. Antony's HSS",
    mono: "SA",
    tone: "bg-mist text-ink",
    role: "Higher Secondary",
    text: "Thanjavur. Scored 72%.",
    date: "2021 – 2022",
  },
  {
    org: "St. Antony's HSS",
    mono: "SA",
    tone: "bg-mist text-ink",
    role: "Secondary School",
    text: "Thanjavur. Scored 79%.",
    date: "2019 – 2020",
  },
];

export const layers = [
  {
    name: "Interface",
    line: "What people see and touch.",
    tools: ["React.js", "JavaScript", "HTML5", "CSS3", "Bootstrap", "Responsive design"],
    face: "#3567f0",
    side: "#1f47b8",
    text: "#ffffff",
  },
  {
    name: "API",
    line: "The contract between screen and server.",
    tools: ["REST APIs", "Client–server architecture", "Postman"],
    face: "#7aa2ff",
    side: "#4f74cf",
    text: "#0b1f5c",
  },
  {
    name: "Application",
    line: "Where the rules live.",
    tools: ["Java", "Spring Boot", "Spring Security", "OOP", "CRUD operations"],
    face: "#f07a35",
    side: "#b9521a",
    text: "#2b1000",
  },
  {
    name: "Data",
    line: "What must still be true tomorrow.",
    tools: ["PostgreSQL", "MySQL", "Spring Data JPA", "SQL", "Relational databases"],
    face: "#3aa865",
    side: "#247043",
    text: "#04210f",
  },
  {
    name: "Delivery",
    line: "From a laptop to a live URL.",
    tools: ["Git", "GitHub", "Docker", "Maven", "AI-assisted dev with code review", "Agentic AI tools"],
    face: "#2b2e36",
    side: "#14161a",
    text: "#ffffff",
  },
  {
    name: "Quality",
    line: "Proving it works before saying it does.",
    tools: ["Manual testing", "API testing", "Functional testing", "Debugging", "Technical documentation"],
    face: "#ffe17a",
    side: "#d6b53e",
    text: "#3d2c00",
  },
];
