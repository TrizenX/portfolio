import ThemeToggle from "@/components/ThemeToggle";

const GitHubIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.4.6.1.82-.26.82-.58v-2.03c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.11-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 24 12c0-6.63-5.37-12-12-12z" /></svg>
);
const LinkedInIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.55C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.72C24 .77 23.2 0 22.22 0z" /></svg>
);
const MailIcon = ({ s = 15 }: { s?: number }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m2 7 10 6 10-6" /></svg>
);
const ArrowIcon = ({ s = 14 }: { s?: number }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M8 7h9v9" /></svg>
);

const btn = "inline-flex items-center gap-2 rounded-lg px-[18px] py-2.5 text-sm font-medium";
const btnPrimary = `${btn} bg-btn-bg text-btn-fg transition-opacity hover:opacity-85`;
const btnOutline = `${btn} border border-border transition-colors hover:bg-accent`;
const navLink = "rounded-lg px-3 py-2 text-sm text-muted hover:bg-accent hover:text-fg";
const card = "rounded-xl border border-border bg-card p-[22px] md:p-8";

const Kicker = ({ children }: { children: React.ReactNode }) => (
  <p className="font-mono text-[13px] uppercase tracking-[0.08em] text-muted2">{children}</p>
);
const SectionTitle = ({ children, className = "mb-2" }: { children: React.ReactNode; className?: string }) => (
  <h2 className={`mt-3 text-[30px] font-semibold tracking-[-0.025em] ${className}`}>{children}</h2>
);

const Bullets = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`grid gap-1.5 text-[14.5px] leading-[1.65] text-muted [&_strong]:font-medium [&_strong]:text-fg ${className}`}>
    {children}
  </div>
);
const Bullet = ({ children }: { children: React.ReactNode }) => (
  <div className="flex gap-2.5"><span className="text-muted2">–</span><span>{children}</span></div>
);
const Chip = ({ children, mono = false, className = "" }: { children: React.ReactNode; mono?: boolean; className?: string }) => (
  <span className={`rounded-md border border-border px-2.5 py-1 text-[12.5px] text-muted ${mono ? "font-mono" : ""} ${className}`}>
    {children}
  </span>
);

const JobRow = ({ date, sub, title, company, children, className = "" }: {
  date: string;
  sub: string;
  title: React.ReactNode;
  company?: string;
  children: React.ReactNode;
  className?: string;
}) => (
  <div className={`flex flex-wrap gap-x-12 gap-y-4 border-t border-border py-7 md:py-9 ${className}`}>
    <div className="flex w-full shrink-0 items-baseline gap-2.5 md:block md:w-[200px]">
      <p className="font-mono text-[13px]">{date}</p>
      <p className="text-[13px] text-muted2 md:mt-1.5">{sub}</p>
    </div>
    <div className="min-w-[300px] flex-1">
      <h3 className="text-[17px] font-semibold tracking-[-0.01em]">
        {title}
        {company && <span className="font-normal text-muted"> · {company}</span>}
      </h3>
      {children}
    </div>
  </div>
);

const ProjectName = ({ name, tag }: { name: string; tag?: string }) => (
  <p className="mb-2 text-sm font-medium">
    {name}
    {tag && <span className="font-normal text-muted2"> — {tag}</span>}
  </p>
);

export default function Page() {
  return (
    <>
      <nav className="sticky top-0 z-50 border-b border-border bg-nav backdrop-blur-md">
        <div className="mx-auto flex h-[60px] max-w-5xl items-center justify-between gap-4 px-6">
          <a href="#top" className="text-[15px] font-semibold tracking-[-0.01em]">Đinh Minh Trí</a>
          <div className="flex items-center gap-1">
            <div className="hidden items-center gap-1 md:flex">
              <a className={navLink} href="#work">Work</a>
              <a className={navLink} href="#cases">Case Studies</a>
              <a className={navLink} href="#oss">Open Source</a>
              <a className={navLink} href="#skills">Skills</a>
              <a className={navLink} href="#contact">Contact</a>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </nav>

      <header id="top" className="hero-grid relative scroll-mt-20 border-b border-border">
        <div className="relative z-[1] mx-auto flex max-w-5xl animate-rise flex-wrap items-center gap-9 px-5 pb-12 pt-14 md:gap-16 md:px-6 md:pb-[72px] md:pt-24">
          <div className="min-w-[320px] flex-1">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-[13px] text-muted">
              <span className="size-1.5 rounded-full bg-fg" />
              Open to new opportunities
            </div>
            <h1 className="mt-7 text-balance text-[clamp(42px,7vw,64px)] font-semibold leading-[1.04] tracking-[-0.035em]">
              Đinh Minh Trí
            </h1>
            <p className="mt-[18px] text-[19px] tracking-[-0.01em] text-muted">
              Senior Applied AI Engineer&nbsp;&nbsp;·&nbsp;&nbsp;Senior Full Stack Engineer
            </p>
            <p className="mt-[22px] max-w-[620px] text-pretty text-base leading-[1.75] text-muted">
              6+ years architecting highly scalable, event-driven platforms and AI-integrated enterprise
              systems — from multi-agent orchestration and RAG ecosystems to real-time data streaming,
              taken end-to-end from architecture to cloud-native production.
            </p>
            <div className="mt-[34px] flex flex-wrap gap-3">
              <a className={btnPrimary} href="mailto:minhtridinh.kayden@gmail.com"><MailIcon />Get in touch</a>
              <a className={btnOutline} href="https://github.com/minhtridinh-kayden" target="_blank" rel="noopener noreferrer"><GitHubIcon />GitHub</a>
              <a className={btnOutline} href="https://linkedin.com/in/minhtridinh" target="_blank" rel="noopener noreferrer"><LinkedInIcon />LinkedIn</a>
              <a className={btnOutline} href="/DinhMinhTri_CV.pdf" download>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" /></svg>
                Download CV
              </a>
            </div>
            <div className="mt-10 flex flex-wrap gap-6 border-t border-border pt-7 md:gap-12">
              <div>
                <p className="text-[26px] font-semibold tracking-[-0.02em]">6+</p>
                <p className="mt-1 text-[13px] text-muted">Years of experience</p>
              </div>
              <div>
                <p className="text-[26px] font-semibold tracking-[-0.02em]">10+</p>
                <p className="mt-1 text-[13px] text-muted">Production projects</p>
              </div>
              <div>
                <p className="text-[26px] font-semibold tracking-[-0.02em]">1</p>
                <p className="mt-1 text-[13px] text-muted">Open-source library on PyPI</p>
              </div>
            </div>
            <div className="mt-9 flex flex-wrap gap-6 font-mono text-[13px] text-muted2">
              <span className="inline-flex items-center gap-[7px]">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
                Ho Chi Minh City, Vietnam
              </span>
              <span className="inline-flex items-center gap-[7px]">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                +84 396 007 670
              </span>
              <span className="inline-flex items-center gap-[7px]"><MailIcon s={13} />minhtridinh.kayden@gmail.com</span>
            </div>
          </div>
          <div className="min-w-0 shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/portrait.png"
              alt="Đinh Minh Trí"
              className="block aspect-3/4 max-h-[420px] w-full max-w-full rounded-2xl border border-border object-cover object-top md:aspect-auto md:h-[400px] md:max-h-none md:w-[300px]"
            />
          </div>
        </div>
      </header>

      <section id="work" className="scroll-mt-20">
        <div className="mx-auto max-w-5xl px-5 pb-20 pt-14 md:px-6 md:py-20">
          <Kicker>01 — Experience</Kicker>
          <SectionTitle>Where I&apos;ve worked</SectionTitle>
          <p className="mb-6 text-[15px] text-muted">Six years across enterprise AI, logistics platforms, and high-traffic products.</p>

          <JobRow date="Feb 2026 — Present" sub="Ho Chi Minh City" title="Senior Applied AI Engineer" company="Vinsmart Future — Vingroup">
            <div className="mt-5 grid gap-5">
              <div>
                <ProjectName name="Enterprise Search" tag="internal AI knowledge base" />
                <Bullets>
                  <Bullet>Architected a scalable knowledge base on RAG, hybrid retrieval, vector search, and reranking — accelerating discovery across SharePoint, OneDrive, and internal repositories.</Bullet>
                  <Bullet>Designed end-to-end AI pipelines: ingestion, dense embeddings, real-time query processing, access-control enforcement, and LLM observability with Langfuse.</Bullet>
                </Bullets>
              </div>
              <div>
                <ProjectName name="Vivipedia" tag="public AI encyclopedia" />
                <Bullets>
                  <Bullet>Engineered a platform that autonomously drafts knowledge articles from official state news, with human-in-the-loop expert validation before publication.</Bullet>
                  <Bullet>Built the multi-agent orchestration system for source synthesis, citation tracking, and fact-checking; scaled outputs to a reliable high-traffic production platform.</Bullet>
                </Bullets>
              </div>
              <div>
                <ProjectName name="Clinical AI Suite" tag="healthcare domain" />
                <Bullets>
                  <Bullet><strong>Patient Summary</strong> — production LLM service extracting structured clinical data (history, medications, allergies) from Vietnamese patient records; FastAPI on a hexagonal architecture with multi-agent section summarization (progression, problems, meds, vitals/labs, alerts).</Bullet>
                  <Bullet><strong>Medical Note Reconstruction</strong> — service that parses raw Vietnamese medical notes (outpatient, inpatient, emergency) into structured patient guidance: treatment instructions, home monitoring, nutrition and lifestyle, danger-sign warnings, and follow-up schedules.</Bullet>
                  <Bullet>Established evaluation as an engineering discipline: golden datasets with evals running as a CI gate before every release, and every production error converted into a regression test case.</Bullet>
                </Bullets>
              </div>
            </div>
          </JobRow>

          <JobRow date="Aug 2025 — Feb 2026" sub="Ho Chi Minh City" title="Senior Full Stack Engineer" company="The CrownX — Masan Group">
            <div className="mt-5 grid gap-5">
              <div>
                <ProjectName name="Logistics Core Modernization" />
                <Bullets>
                  <Bullet>Spearheaded migration of a nationwide platform from a legacy monolith to a decoupled, event-driven microservices architecture.</Bullet>
                  <Bullet>Developed high-throughput streaming pipelines with Apache Kafka and Python/Node.js, processing thousands of supply-chain events per minute.</Bullet>
                </Bullets>
              </div>
              <div>
                <ProjectName name="Supply Chain Visibility Suite" />
                <Bullets>
                  <Bullet>Built RESTful APIs and responsive dashboards giving warehouse managers real-time visibility into inventory and nationwide fulfillment.</Bullet>
                  <Bullet>Cut latency by 60%+ and eliminated sync bottlenecks through query optimization and scalable Azure infrastructure.</Bullet>
                </Bullets>
              </div>
            </div>
          </JobRow>

          <JobRow date="Sep 2022 — Aug 2025" sub="Remote" title="Full Stack Developer" company="CHEK Technology">
            <Bullets className="mt-5">
              <Bullet><strong>VibeData Studio</strong> — led full-stack architecture for an AI-agent workspace using React, TypeScript, SSE, and the Claude Agent SDK to autonomously generate governed data pipelines on Microsoft Fabric.</Bullet>
              <Bullet><strong>My Branding Loyalty Platform</strong> — engineered a backend handling millions of concurrent transactions on Django and Cassandra, with an SEO-optimized Next.js frontend.</Bullet>
              <Bullet><strong>VPMilk Corporate Website</strong> — directed a team of 3 developers on Laravel, establishing rigorous CI/CD workflows and automated testing.</Bullet>
            </Bullets>
          </JobRow>

          <JobRow date="Mar 2023 — Sep 2023" sub="Remote · Freelance" title="Full Stack Developer" company="Upwork">
            <Bullets className="mt-5">
              <Bullet><strong>Bilingual Dictionary Ecosystem</strong> — built a Vietnamese–English application driving a 70% improvement in vocabulary acquisition for active users.</Bullet>
              <Bullet>Optimized relational schemas and data-fetching strategies, improving retrieval speed by 50%.</Bullet>
            </Bullets>
          </JobRow>

          <JobRow date="Feb 2021 — Sep 2022" sub="Remote · Freelance" title="Backend Developer" company="Upwork">
            <Bullets className="mt-5">
              <Bullet><strong>Fitness Enterprise CRM</strong> — built custom operational systems for regional fitness centers, automating admin tasks and lifting operational efficiency by 60%.</Bullet>
            </Bullets>
          </JobRow>
        </div>
      </section>

      <section id="cases" className="scroll-mt-20 border-t border-border">
        <div className="mx-auto max-w-5xl px-5 pb-20 pt-14 md:px-6 md:py-20">
          <Kicker>02 — Case Studies</Kicker>
          <SectionTitle>Selected work, in depth</SectionTitle>
          <p className="mb-6 text-[15px] text-muted">The architecture and decisions behind the two systems I&apos;m most proud of.</p>
          <div className="grid gap-5">
            <div className={card}>
              <h3 className="text-[19px] font-semibold tracking-[-0.015em]">Enterprise Search — RAG at enterprise scale</h3>
              <p className="mt-1.5 text-sm text-muted2">Vinsmart Future — Vingroup</p>
              <p className="mt-[18px] max-w-[760px] text-pretty text-[14.5px] leading-[1.7] text-muted">
                An internal knowledge base indexing SharePoint Online, SharePoint On-Premises, and intranet
                systems into Qdrant, split into two planes: an offline ingestion plane (connectors, parsing,
                embedding) and a latency-sensitive online serving plane (retrieval, reranking, generation with citations).
              </p>
              <p className="mb-2.5 mt-[22px] text-[13px] font-semibold uppercase tracking-[0.06em] text-muted2">Key decisions</p>
              <Bullets>
                <Bullet><strong>Hybrid retrieval over pure vector search</strong> — BM25 and dense retrieval run in parallel and fuse via Reciprocal Rank Fusion; exact-match document codes, out-of-domain Vietnamese vocabulary, and short queries all defeat embeddings alone.</Bullet>
                <Bullet><strong>Permission-aware retrieval, never post-filtered</strong> — ACLs denormalized into every chunk and applied as query-time filters; user identity resolved through Graph API, LDAP tokenGroups, and SharePoint-native groups.</Bullet>
                <Bullet><strong>Three-layer delete architecture</strong> — instant tombstone soft-delete, nightly full reconciliation, and a serving-layer ACL check as the last line of defense: no &quot;ghost documents&quot; ever linger in the index.</Bullet>
                <Bullet><strong>Quality-score parser routing</strong> — primary parser with a score threshold, falling back to VLM-based parsing for complex scans and tables, so poor input never silently degrades answers.</Bullet>
              </Bullets>
              <div className="mt-[22px] flex flex-wrap gap-2">
                {["Qdrant", "AWS Bedrock", "Hatchet", "dlt", "Kubernetes (EKS)", "Langfuse", "Go", "Python"].map((t) => <Chip key={t} mono>{t}</Chip>)}
              </div>
            </div>

            <div className={card}>
              <h3 className="text-[19px] font-semibold tracking-[-0.015em]">Clinical AI — structured data from Vietnamese medical records</h3>
              <p className="mt-1.5 text-sm text-muted2">Vinsmart Future — Vingroup · healthcare domain</p>
              <p className="mt-[18px] max-w-[760px] text-pretty text-[14.5px] leading-[1.7] text-muted">
                A suite of LLM services turning raw Vietnamese clinical text into structured, validated data
                for hospital systems — patient-history summarization and medical-note reconstruction across
                outpatient, inpatient, and emergency visits.
              </p>
              <p className="mb-2.5 mt-[22px] text-[13px] font-semibold uppercase tracking-[0.06em] text-muted2">Key decisions</p>
              <Bullets>
                <Bullet><strong>Hexagonal architecture</strong> — domain logic fully independent of FastAPI, the LLM gateway, Redis, and Langfuse; any adapter can be swapped without touching the core.</Bullet>
                <Bullet><strong>Graceful degradation</strong> — Redis and Langfuse are optional dependencies; when unreachable, the service falls back to built-in prompts and keeps serving.</Bullet>
                <Bullet><strong>PII protected by design</strong> — deterministic hash-token de-identification instead of simple masking; emails, phone numbers, and national IDs stripped from clinical text before any data reaches observability.</Bullet>
                <Bullet><strong>Evaluation as a CI gate</strong> — golden datasets run before every release, and every production error becomes a regression test case.</Bullet>
              </Bullets>
              <div className="mt-[22px] flex flex-wrap gap-2">
                {["FastAPI", "Python", "Redis", "Langfuse", "Docker"].map((t) => <Chip key={t} mono>{t}</Chip>)}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="oss" className="scroll-mt-20 border-t border-border">
        <div className="mx-auto max-w-5xl px-5 pb-20 pt-14 md:px-6 md:py-20">
          <Kicker>03 — Open Source</Kicker>
          <SectionTitle className="mb-9">Things I maintain</SectionTitle>
          <a
            className={`${card} block transition-colors hover:bg-accent`}
            href="https://github.com/minhtridinh-kayden/viparse"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[17px] font-semibold">viparse</span>
                <Chip className="rounded-full">MIT · PyPI</Chip>
              </div>
              <span className="text-muted2"><ArrowIcon s={16} /></span>
            </div>
            <p className="mt-[18px] max-w-[760px] text-pretty text-[14.5px] leading-[1.7] text-muted">
              Vietnamese-first document loader for RAG pipelines. Converts legacy TCVN3/VNI/VISCII encodings
              to clean Unicode NFC, with diacritic-aware OCR for scanned PDFs and a commercial hosted API on
              top. Encoding detection uses a syllable-inventory scoring model with confidence thresholds,
              backed by round-trip verification tests and a corpus of real corrupted files.
            </p>
            <div className="mt-[18px] flex flex-wrap gap-2">
              {["Python", "OCR", "Vietnamese NLP", "RAG"].map((t) => <Chip key={t}>{t}</Chip>)}
            </div>
          </a>
        </div>
      </section>

      <section id="skills" className="scroll-mt-20 border-t border-border">
        <div className="mx-auto max-w-5xl px-5 pb-20 pt-14 md:px-6 md:py-20">
          <Kicker>04 — Skills</Kicker>
          <SectionTitle className="mb-9">Technical toolkit</SectionTitle>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-3.5">
            {([
              ["AI & Machine Learning", ["Claude Agent SDK", "RAG Architectures", "Vector Search", "Multi-Agent Systems", "Prompt Engineering", "Langfuse"]],
              ["Languages", ["Go", "Python", "TypeScript", "JavaScript", "PHP"]],
              ["Frontend", ["React", "Next.js", "TanStack Query", "Zustand", "Tailwind CSS", "shadcn/ui"]],
              ["Backend", ["FastAPI", "Django", "Node.js", "Express", "Laravel", "Gin / Fiber"]],
              ["Data & Databases", ["Apache Kafka", "dbt", "Microsoft Fabric", "PostgreSQL", "Cassandra", "MongoDB"]],
              ["Cloud & DevOps", ["Microsoft Azure", "Docker", "Kubernetes", "CI/CD Pipelines", "Nginx"]],
            ] as [string, string[]][]).map(([group, items]) => (
              <div className="rounded-xl border border-border bg-card p-[22px]" key={group}>
                <p className="mb-3.5 text-sm font-semibold">{group}</p>
                <div className="flex flex-wrap gap-2">{items.map((t) => <Chip key={t}>{t}</Chip>)}</div>
              </div>
            ))}
          </div>
          <JobRow date="2014 — 2018" sub="Education" title="B.Eng. Electrical & Electronics Engineering" className="mt-14">
            <p className="mt-2 text-[14.5px] text-muted">Ho Chi Minh City University of Technology and Education</p>
          </JobRow>
        </div>
      </section>

      <section id="contact" className="scroll-mt-20 border-t border-border">
        <div className="mx-auto max-w-5xl px-5 py-[72px] text-center md:px-6 md:py-[104px]">
          <Kicker>05 — Contact</Kicker>
          <h2 className="mt-4 text-balance text-[clamp(30px,4.5vw,42px)] font-semibold tracking-[-0.03em]">
            Let&apos;s build something together.
          </h2>
          <p className="mx-auto mt-4 max-w-[480px] text-pretty text-base leading-[1.7] text-muted">
            I&apos;m open to senior AI and full-stack roles, consulting, and interesting collaborations.
            My inbox is always open.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a className={`${btnPrimary} px-5 py-[11px]`} href="mailto:minhtridinh.kayden@gmail.com">
              minhtridinh.kayden@gmail.com
              <ArrowIcon />
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-6 py-7">
          <p className="text-[13px] text-muted2">© 2026 Đinh Minh Trí</p>
          <div className="flex gap-5 text-[13px]">
            <a className="text-muted hover:text-fg" href="https://github.com/minhtridinh-kayden" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a className="text-muted hover:text-fg" href="https://linkedin.com/in/minhtridinh" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className="text-muted hover:text-fg" href="mailto:minhtridinh.kayden@gmail.com">Email</a>
          </div>
        </div>
      </footer>
    </>
  );
}
