export const profile = {
  name: "Đinh Minh Trí",
  role: "Senior Applied AI Engineer · Senior Full Stack Engineer",
  badge: "Open to new opportunities",
  summary:
    "6+ years architecting highly scalable, event-driven platforms and AI-integrated enterprise systems — from multi-agent orchestration and RAG ecosystems to real-time data streaming, taken end-to-end from architecture to cloud-native production.",
  location: "Ho Chi Minh City, Vietnam",
  phone: "+84 396 007 670",
  email: "minhtridinh.kayden@gmail.com",
  github: "https://github.com/minhtridinh-kayden",
  linkedin: "https://linkedin.com/in/minhtridinh",
  org: "https://github.com/TrizenX",
  // The studio's site, which is a different destination from `org` above: that
  // one is the code, this one is the catalogue. trizenx.com links here and
  // nothing linked back, so a reader who decided the work was credible and
  // wanted the rest of it had nowhere to click.
  studio: "https://trizenx.com",
  cvPath: "/DinhMinhTri_CV.pdf",
  portrait: "/portrait.png",
};

export const stats = [
  { value: "6+", label: "Years of experience" },
  { value: "10+", label: "Production projects" },
  { value: "1", label: "Open-source library on PyPI" },
];

export const navLinks = [
  { href: "#work", label: "Work" },
  { href: "#cases", label: "Case Studies" },
  { href: "#oss", label: "Open Source" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export type Project = {
  name?: string;
  tag?: string;
  /** Bullet text; `**bold**` segments are highlighted. */
  bullets: string[];
};

export type Job = {
  date: string;
  place: string;
  title: string;
  company: string;
  projects: Project[];
};

export const jobs: Job[] = [
  {
    date: "Feb 2026 — Present",
    place: "Ho Chi Minh City",
    title: "Senior Applied AI Engineer",
    company: "Vinsmart Future — Vingroup",
    projects: [
      {
        name: "Enterprise Search",
        tag: "internal AI knowledge base",
        bullets: [
          "Architected a scalable knowledge base on RAG, hybrid retrieval, vector search, and reranking — accelerating discovery across SharePoint, OneDrive, and internal repositories.",
          "Designed end-to-end AI pipelines: ingestion, dense embeddings, real-time query processing, access-control enforcement, and LLM observability with Langfuse.",
        ],
      },
      {
        name: "Vivipedia",
        tag: "public AI encyclopedia",
        bullets: [
          "Engineered a platform that autonomously drafts knowledge articles from official state news, with human-in-the-loop expert validation before publication.",
          "Built the multi-agent orchestration system for source synthesis, citation tracking, and fact-checking; scaled outputs to a reliable high-traffic production platform.",
        ],
      },
      {
        name: "Clinical AI Suite",
        tag: "healthcare domain",
        bullets: [
          "**Patient Summary** — production LLM service extracting structured clinical data (history, medications, allergies) from Vietnamese patient records; FastAPI on a hexagonal architecture with multi-agent section summarization (progression, problems, meds, vitals/labs, alerts).",
          "**Medical Note Reconstruction** — service that parses raw Vietnamese medical notes (outpatient, inpatient, emergency) into structured patient guidance: treatment instructions, home monitoring, nutrition and lifestyle, danger-sign warnings, and follow-up schedules.",
          "Established evaluation as an engineering discipline: golden datasets with evals running as a CI gate before every release, and every production error converted into a regression test case.",
        ],
      },
    ],
  },
  {
    date: "Aug 2025 — Feb 2026",
    place: "Ho Chi Minh City",
    title: "Senior Full Stack Engineer",
    company: "The CrownX — Masan Group",
    projects: [
      {
        name: "Logistics Core Modernization",
        bullets: [
          "Spearheaded migration of a nationwide platform from a legacy monolith to a decoupled, event-driven microservices architecture.",
          "Developed high-throughput streaming pipelines with Apache Kafka and Python/Node.js, processing thousands of supply-chain events per minute.",
        ],
      },
      {
        name: "Supply Chain Visibility Suite",
        bullets: [
          "Built RESTful APIs and responsive dashboards giving warehouse managers real-time visibility into inventory and nationwide fulfillment.",
          "Cut latency by 60%+ and eliminated sync bottlenecks through query optimization and scalable Azure infrastructure.",
        ],
      },
    ],
  },
  {
    date: "Sep 2022 — Aug 2025",
    place: "Remote",
    title: "Full Stack Developer",
    company: "CHEK Technology",
    projects: [
      {
        bullets: [
          "**VibeData Studio** — led full-stack architecture for an AI-agent workspace using React, TypeScript, SSE, and the Claude Agent SDK to autonomously generate governed data pipelines on Microsoft Fabric.",
          "**My Branding Loyalty Platform** — engineered a backend handling millions of concurrent transactions on Django and Cassandra, with an SEO-optimized Next.js frontend.",
          "**VPMilk Corporate Website** — directed a team of 3 developers on Laravel, establishing rigorous CI/CD workflows and automated testing.",
        ],
      },
    ],
  },
  {
    date: "Mar 2023 — Sep 2023",
    place: "Remote · Freelance",
    title: "Full Stack Developer",
    company: "Upwork",
    projects: [
      {
        bullets: [
          "**Bilingual Dictionary Ecosystem** — built a Vietnamese–English application driving a 70% improvement in vocabulary acquisition for active users.",
          "Optimized relational schemas and data-fetching strategies, improving retrieval speed by 50%.",
        ],
      },
    ],
  },
  {
    date: "Feb 2021 — Sep 2022",
    place: "Remote · Freelance",
    title: "Backend Developer",
    company: "Upwork",
    projects: [
      {
        bullets: [
          "**Fitness Enterprise CRM** — built custom operational systems for regional fitness centers, automating admin tasks and lifting operational efficiency by 60%.",
        ],
      },
    ],
  },
];

export type CaseStudy = {
  title: string;
  org: string;
  description: string;
  decisions: string[];
  stack: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    title: "Enterprise Search — RAG at enterprise scale",
    org: "Vinsmart Future — Vingroup",
    description:
      "An internal knowledge base indexing SharePoint Online, SharePoint On-Premises, and intranet systems into Qdrant, split into two planes: an offline ingestion plane (connectors, parsing, embedding) and a latency-sensitive online serving plane (retrieval, reranking, generation with citations).",
    decisions: [
      "**Hybrid retrieval over pure vector search** — BM25 and dense retrieval run in parallel and fuse via Reciprocal Rank Fusion; exact-match document codes, out-of-domain Vietnamese vocabulary, and short queries all defeat embeddings alone.",
      "**Permission-aware retrieval, never post-filtered** — ACLs denormalized into every chunk and applied as query-time filters; user identity resolved through Graph API, LDAP tokenGroups, and SharePoint-native groups.",
      '**Three-layer delete architecture** — instant tombstone soft-delete, nightly full reconciliation, and a serving-layer ACL check as the last line of defense: no "ghost documents" ever linger in the index.',
      "**Quality-score parser routing** — primary parser with a score threshold, falling back to VLM-based parsing for complex scans and tables, so poor input never silently degrades answers.",
    ],
    stack: ["Qdrant", "AWS Bedrock", "Hatchet", "dlt", "Kubernetes (EKS)", "Langfuse", "Go", "Python"],
  },
  {
    title: "Clinical AI — structured data from Vietnamese medical records",
    org: "Vinsmart Future — Vingroup · healthcare domain",
    description:
      "A suite of LLM services turning raw Vietnamese clinical text into structured, validated data for hospital systems — patient-history summarization and medical-note reconstruction across outpatient, inpatient, and emergency visits.",
    decisions: [
      "**Hexagonal architecture** — domain logic fully independent of FastAPI, the LLM gateway, Redis, and Langfuse; any adapter can be swapped without touching the core.",
      "**Graceful degradation** — Redis and Langfuse are optional dependencies; when unreachable, the service falls back to built-in prompts and keeps serving.",
      "**PII protected by design** — deterministic hash-token de-identification instead of simple masking; emails, phone numbers, and national IDs stripped from clinical text before any data reaches observability.",
      "**Evaluation as a CI gate** — golden datasets run before every release, and every production error becomes a regression test case.",
    ],
    stack: ["FastAPI", "Python", "Redis", "Langfuse", "Docker"],
  },
];

export const openSource = {
  name: "viparse",
  badge: "MIT · PyPI",
  href: "https://viparse.trizenx.com",
  repo: "https://github.com/TrizenX/viparse",
  pypi: "https://pypi.org/project/viparse/",
  description:
    "Vietnamese-first document loader for RAG pipelines. Converts legacy TCVN3/VNI/VISCII encodings to clean Unicode NFC, with diacritic-aware OCR for scanned PDFs and a commercial hosted API on top. Encoding detection uses a syllable-inventory scoring model with confidence thresholds, backed by round-trip verification tests and a corpus of real corrupted files.",
  tags: ["Python", "OCR", "Vietnamese NLP", "RAG"],
};

export const skillGroups: { group: string; items: string[] }[] = [
  { group: "AI & Machine Learning", items: ["Claude Agent SDK", "RAG Architectures", "Vector Search", "Multi-Agent Systems", "Prompt Engineering", "Langfuse"] },
  { group: "Languages", items: ["Go", "Python", "TypeScript", "JavaScript", "PHP"] },
  { group: "Frontend", items: ["React", "Next.js", "TanStack Query", "Zustand", "Tailwind CSS", "shadcn/ui"] },
  { group: "Backend", items: ["FastAPI", "Django", "Node.js", "Express", "Laravel", "Gin / Fiber"] },
  { group: "Data & Databases", items: ["Apache Kafka", "dbt", "Microsoft Fabric", "PostgreSQL", "Cassandra", "MongoDB"] },
  { group: "Cloud & DevOps", items: ["Microsoft Azure", "Docker", "Kubernetes", "CI/CD Pipelines", "Nginx"] },
];

export const education = {
  date: "2014 — 2018",
  degree: "B.Eng. Electrical & Electronics Engineering",
  school: "Ho Chi Minh City University of Technology and Education",
};
