export type ProjectPreview = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  objectFit: "contain" | "cover";
};

export type ProjectPreviewFrame = {
  src: string;
  alt: string;
};

export type ProjectCaseStudy = {
  overview: string;
  problem: string;
  responsibilities: string[];
  approach: {
    title: string;
    description: string;
  }[];
  outcome: string[];
  learned: string[];
};

export type ProjectStackGroup = {
  layer: string;
  items: string[];
};

export type Project = {
  slug: "careertrack" | "fina" | "recruitment-system";
  title: string;
  category: string;
  description: string;
  role: string;
  year: string;
  technologies: string[];
  contribution: string;
  highlights: string[];
  flow: [string, string, string];
  accent: {
    color: string;
    background: string;
  };
  preview?: ProjectPreview;
  secondaryPreview?: ProjectPreviewFrame;
  /** Public URL of a live product, shown as a link on the case study page. */
  liveUrl?: string;
  /** Tech stack by layer, shown as its own section on the case study page. */
  stack?: ProjectStackGroup[];
  caseStudy: ProjectCaseStudy;
};

export const projects: Project[] = [
  {
    slug: "careertrack",
    title: "CareerTrack",
    category: "Personal Product · Live",
    description:
      "A job application tracker where every application has its own steps, a clear status, and a place on a board. Live at careertrack.dev.",
    role: "Solo Developer",
    contribution:
      "Designed, built, and deployed the whole product on my own: four backend services, a Next.js frontend with an admin CMS, and the cloud setup behind it.",
    highlights: [
      "Microservices",
      "Token-based auth",
      "CI/CD to AWS",
    ],
    flow: ["Sign up", "Track applications", "Move on the board"],
    technologies: [
      "Java 21",
      "Spring Boot",
      "Next.js",
      "PostgreSQL",
      "Docker",
      "AWS",
    ],
    year: "2026",
    accent: {
      color: "#C7F070",
      background: "#15181B",
    },
    preview: {
      src: "/projects/careertrack-home.png",
      alt: "CareerTrack home page with the headline \"Your job search, organized\" and a preview of the dashboard.",
      caption: "Live product · careertrack.dev",
      width: 1210,
      height: 1000,
      objectFit: "contain",
    },
    secondaryPreview: {
      src: "/projects/careertrack-login.png",
      alt: "CareerTrack sign-in page.",
    },
    liveUrl: "https://careertrack.dev",
    stack: [
      {
        layer: "Backend services",
        items: [
          "Java 21",
          "Spring Boot 4",
          "Spring Security",
          "Spring Data JPA",
          "Flyway",
        ],
      },
      {
        layer: "API gateway",
        items: [
          "Spring Cloud Gateway",
          "OAuth2 Resource Server",
          "Bucket4j rate limiting",
        ],
      },
      {
        layer: "Auth & security",
        items: [
          "JWT (RS256) with JWKS",
          "Token revocation list",
          "Admin 2FA",
          "Cloudflare Turnstile",
        ],
      },
      {
        layer: "Frontend",
        items: [
          "Next.js 16",
          "React 19",
          "TypeScript",
          "Tailwind CSS 4",
          "Zod",
          "Turborepo",
        ],
      },
      {
        layer: "Data & storage",
        items: [
          "PostgreSQL",
          "Cloudflare R2 (CV files)",
          "Daily backups to AWS S3",
        ],
      },
      {
        layer: "Infrastructure",
        items: [
          "AWS EC2",
          "Docker Compose",
          "AWS SES (email)",
          "Vercel",
          "systemd watchdog",
        ],
      },
      {
        layer: "CI/CD & testing",
        items: [
          "GitHub Actions",
          "GitHub Container Registry",
          "JUnit + Testcontainers",
          "Vitest",
        ],
      },
    ],
    caseStudy: {
      overview:
        "CareerTrack helps people keep their job search in one place. Each application gets its own steps, a status, notes, and history, and can be moved along a board. Users can also store one CV, write templates, and export or delete their data at any time.",
      problem:
        "Job seekers often track applications in a spreadsheet that falls out of date. Each company has a different process, so a fixed list of statuses does not fit. The product also had to be safe to open to the public: real accounts, real emails, and personal data.",
      responsibilities: [
        "Built four Spring Boot services: API gateway, auth, career data, and email notifications.",
        "Built the Next.js user app and a separate admin CMS in one Turborepo.",
        "Set up the AWS server, Docker images, database backups, and monitoring alerts.",
        "Wrote automated tests for each service and set up CI/CD with an approval step before production.",
      ],
      approach: [
        {
          title: "Verify every request twice",
          description:
            "The auth service signs tokens with RS256 and publishes its public keys (JWKS). The gateway and each service check the token on their own, and a revocation list lets signed-out tokens stop working within seconds.",
        },
        {
          title: "Small services, clear jobs",
          description:
            "Auth owns accounts, career owns application data, and notification only sends email. The gateway is the single public entry point and adds rate limits per user and per client.",
        },
        {
          title: "Safe releases",
          description:
            "Each merge runs the tests, builds a Docker image, and waits for my approval before it becomes production. Only the newest commit on main can be published, so an old build cannot roll production back by accident.",
        },
      ],
      outcome: [
        "Live at careertrack.dev with sign-up, email verification, password reset, and account deletion.",
        "Admin CMS at a separate address, protected by two-factor sign-in.",
        "Daily database backups and email alerts when the server has a problem.",
      ],
      learned: [
        "Running a public product means planning for abuse, lost passwords, and data requests, not just the main features.",
        "Clear boundaries between services make each part easier to test and to change without breaking the others.",
      ],
    },
  },
  {
    slug: "fina",
    title: "FINA",
    category: "Financial Application",
    description:
      "A digital financial application built to support customer-facing financial services and transaction workflows.",
    role: "Full Stack Developer",
    contribution:
      "Contributed across API development, system integrations, and customer-facing workflows.",
    highlights: [
      "Customer-facing workflows",
      "API development",
      "System integrations",
    ],
    flow: ["Customer", "Application", "Service integration"],
    technologies: [
      "Java",
      "Spring Boot",
      "Angular",
      "SQL Server",
    ],
    year: "2025 — Present",
    accent: {
      color: "#78B9D8",
      background: "#243B53",
    },
    preview: {
      src: "/projects/fina-home.png",
      alt: "FINA mobile home screen with financial service shortcuts.",
      caption: "Public product preview · FINA mobile screens",
      width: 750,
      height: 1624,
      objectFit: "contain",
    },
    secondaryPreview: {
      src: "/projects/fina-login.png",
      alt: "FINA mobile login screen.",
    },
    caseStudy: {
      overview:
        "FINA is a customer-facing financial application that brings product discovery and financial service workflows into one digital experience. My work spans the interfaces and backend services that support those flows.",
      problem:
        "Customer-facing financial workflows need consistent behavior across frontend screens, APIs, databases, and external system integrations while keeping access controlled and the implementation maintainable.",
      responsibilities: [
        "Developed backend APIs and supporting application logic.",
        "Implemented customer-facing frontend workflows.",
        "Worked across database integration and system integrations.",
        "Contributed to authentication and security-related implementation.",
      ],
      approach: [
        {
          title: "API-led integration",
          description:
            "Kept frontend workflows connected to backend services through structured APIs, separating user-facing behavior from integration concerns.",
        },
        {
          title: "Consistent authentication",
          description:
            "Applied authentication and access considerations across relevant application modules instead of handling authorization independently per screen.",
        },
        {
          title: "End-to-end implementation",
          description:
            "Worked across frontend, backend, database, and integration layers so changes remain understandable as one complete product flow.",
        },
      ],
      outcome: [
        "Customer-facing financial service flows are supported through coordinated frontend and backend implementation.",
        "API, database, and system integration work is organized as part of the application rather than as isolated interface changes.",
        "The implementation reflects a shared full-stack approach across different application modules.",
      ],
      learned: [
        "Cross-layer work requires clear boundaries between interface state, API contracts, and system integration behavior.",
        "For enterprise applications, maintainability and predictable access control matter as much as the visible interface.",
      ],
    },
  },
  {
    slug: "recruitment-system",
    title: "Recruitment System",
    category: "Enterprise HR Platform",
    description:
      "An enterprise recruitment platform designed to manage candidate recruitment workflows from application and assessment through interview and candidate lifecycle management.",
    role: "Full Stack Developer",
    contribution:
      "Developed recruitment workflows, including candidate management and online assessments.",
    highlights: [
      "Candidate management",
      "Online assessments",
      "Interview workflows",
    ],
    flow: ["Application", "Assessment", "Interview"],
    technologies: [
      "Java",
      "Spring Boot",
      "Angular",
      "SQL Server",
    ],
    year: "2025 — Present",
    accent: {
      color: "#A8754F",
      background: "#1F2327",
    },
    preview: {
      src: "/projects/recruitment-online-assessment.png",
      alt: "Recruitment system screen showing the online assessment stage.",
      caption: "Public product preview · Recruitment desktop screens",
      width: 895,
      height: 768,
      objectFit: "cover",
    },
    secondaryPreview: {
      src: "/projects/recruitment-login.png",
      alt: "Recruitment system login screen.",
    },
    caseStudy: {
      overview:
        "The Recruitment System supports enterprise candidate workflows across application, online assessment, interview, and candidate status management.",
      problem:
        "Recruitment operations involve multiple stages and roles. Candidate information, assessment progress, interview activity, and access permissions need to remain consistent across connected frontend and backend modules.",
      responsibilities: [
        "Implemented recruitment workflow behavior across candidate and assessment modules.",
        "Developed backend APIs for candidate and workflow data.",
        "Built frontend screens and interactions for recruitment operations.",
        "Contributed to authentication and authorization implementation.",
      ],
      approach: [
        {
          title: "Workflow-oriented data model",
          description:
            "Organized recruitment features around candidate stages and related workflow state instead of treating each screen as a separate implementation.",
        },
        {
          title: "Secure role-based access",
          description:
            "Contributed authentication and authorization behavior so application actions are available to the appropriate application context.",
        },
        {
          title: "Connected frontend and API work",
          description:
            "Linked Angular interfaces with backend services and database integration to keep candidate and assessment workflows usable across the system.",
        },
      ],
      outcome: [
        "Candidate management, online assessment, and interview workflows are supported within a connected enterprise application.",
        "Recruitment operations can move across application modules with consistent API and frontend implementation.",
        "Authentication and authorization are part of the workflow implementation rather than a separate afterthought.",
      ],
      learned: [
        "Workflow systems need stable state and access boundaries before adding visual complexity.",
        "A good enterprise interface depends on clear API contracts and predictable stage transitions across the full system.",
      ],
    },
  },
];

/** Looks up a project by slug. Pages use this so reordering the list never shows the wrong project. */
export function getProject(slug: Project["slug"]): Project {
  const project = projects.find((item) => item.slug === slug);
  if (!project) {
    throw new Error(`Unknown project: ${slug}`);
  }
  return project;
}

/** The project after this one in the list, wrapping back to the first. */
export function getNextProject(slug: Project["slug"]): Project {
  const index = projects.findIndex((item) => item.slug === slug);
  return projects[(index + 1) % projects.length];
}
