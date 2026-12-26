import { Fragment } from "react";
import { Cursor } from "@/components/Cursor";
import { ProgressBar } from "@/components/ProgressBar";
import { Nav } from "@/components/Nav";
import { Reveal, CountUp } from "@/components/Reveal";

const projects = [
  {
    n: "01",
    title: "Intelligent DocQuery",
    href: "https://github.com/anvithagowda098/intelligent-doc-query",
    blurb:
      "RAG-based document query system using AWS Bedrock for natural-language Q&A over uploaded documents. Serverless Aurora PostgreSQL + S3 backend supporting 50+ docs with 2–3s response times. Improved retrieval relevance by 20–25% over keyword search. Terraform-provisioned, cutting setup time by 30–40%.",
    stack: ["Python", "AWS Bedrock", "Aurora Serverless", "Terraform", "S3"],
  },
  {
    n: "02",
    title: "PhishGuard",
    href: "https://github.com/naksshhh/PhishGuard",
    blurb:
      "Low-latency multi-tier phishing detector with edge (ONNX/WASM) and cloud pipelines. Achieved 99.5%+ F1 with distributed progressive-escalation inference balancing latency, accuracy, and compute. Ships as a Chrome Extension with a FastAPI backend on Google Cloud Run.",
    stack: ["FastAPI", "ONNX / WASM", "Docker", "GCP Cloud Run", "SHAP"],
  },
  {
    n: "03",
    title: "Smart Product Pricing",
    href: "https://github.com/anvithagowda098/smart-pricing",
    blurb:
      "Fine-tuned DeBERTa-v3-large with a regression head on 75K multimodal product listings, hitting 42.22% SMAPE on a 7.5K validation set. Explored PEFT on LLMs, Optuna search, and TF-IDF + LightGBM before settling on the transformer trained with Huber Loss.",
    stack: ["PyTorch", "DeBERTa-v3-large", "LightGBM", "Optuna", "TF-IDF"],
  },
  {
    n: "04",
    title: "One IITP App Teardown",
    href: "https://drive.google.com/file/d/1XG3y7wavrJ4-WkrKNpkbIpoXotqrSfIP/view",
    blurb:
      "Audited IIT Patna's student super-app (29% adoption, −30 NPS). Identified 15+ improvements via RICE scoring. Delivered a phased roadmap and Figma prototypes for stakeholder alignment.",
    stack: ["Product Strategy", "RICE Prioritisation", "User Research"],
  },
  {
    n: "05",
    title: "Zenith Elements",
    href: "https://drive.google.com/drive/u/0/folders/1WOhmVaxgFIvRXbsgq2rVR_7vt0EwyBuN",
    blurb:
      "Identified a gap in affordable campus retail through structured demand research — surveyed 150+ students on style, pricing, and purchase triggers. Translated findings into a curated catalog, iterated on designs and price points through A/B testing, and improved conversion by 20%. Led an 8-member team across sourcing, marketing, and operations from zero to launch.",
    stack: ["D2C Launch", "Agile Development", "A/B Testing", "GTM"],
  },
  {
    n: "06",
    title: "SpendLens",
    href: "https://github.com/anvithagowda098/spendlens",
    blurb:
      "Expense dashboard that turns purchases in several currencies into one clean USD summary, with category totals, top merchants and a what-if exchange rate slider.",
    stack: ["TypeScript", "React"],
  },
  {
    n: "07",
    title: "WebStreax",
    href: "https://github.com/anvithagowda098/web-streax",
    blurb:
      "Streak tracker for the websites you want to visit every day: set a target, check in once a day, watch the streak grow.",
    stack: ["Next.js", "MongoDB", "Tailwind CSS"],
  },
];

const experience = [
  {
    date: "July 2026 — Present",
    role: "Co-founder & CEO",
    org: "Obverti",
    desc: "Building search for the CCTV cameras a building already has: describe a moment in plain words and Obverti finds the clip. I own the product and design, from customer interviews to the working product.",
  },
  {
    date: "July 2026 — September 2026",
    role: "Product Analyst Intern",
    org: "Dozee",
    desc: "Built automated product dashboards tracking utilization, adoption and funnel drop-offs. Interviewed hospital users and internal teams to map workflows, and wrote release notes and product docs.",
  },
  {
    date: "May 2026 — July 2026",
    role: "Intern, PIU Hassan",
    org: "National Highways Authority of India (NHAI)",
    desc: "Supported project management of the ₹500+ Cr Channarayapatna–Hassan Bypass four-laning, coordinating officials, contractors and consultants. Identified a road-safety blackspot at Gorur Circle.",
  },
  {
    date: "May 2026 — July 2026",
    role: "Open Source Contributor",
    org: "kgateway (CNCF)",
    desc: "Wrote and fixed documentation for kgateway, a Kubernetes API gateway.",
  },
  {
    date: "July 2024 — February 2025",
    role: "Full-Stack Developer",
    org: "Anwesha — IIT Patna",
    desc: "Collaborated with the organising committee to revamp the festival website, resolving prior UI/UX bottlenecks and enabling smooth registrations for 3,000+ attendees.",
  },
  {
    date: "May 2024 — March 2025",
    role: "Founding Engineer",
    org: "Bytedocker",
    desc: "Built and shipped the company's React website as its first engineer, sped up page loads, and automated client enquiries.",
  },
];

const achievements = [
  {
    icon: "📈",
    rank: "Top 5%",
    title: "iRage Quant Challenge 2026",
    desc: "Ranked 44th among 8,000+ submissions. Predicted short-term price returns using multivariate signals and lag-difference features under real-world trading constraints.",
  },
  {
    icon: "☁️",
    rank: "Top 3%",
    title: "AWS AI/ML Scholar 2025",
    desc: "Selected from 60,000+ applicants. Awarded the Udacity Nanodegree — 'Future AWS AI Engineer.' Strengthened expertise in data-driven AI/ML applications.",
  },
];

const stats = [
  { n: "5+", l: "Projects shipped with production-grade infrastructure" },
  { n: "75K", l: "Thousand products priced by my ML pipeline" },
  { n: "99.5", l: "% F1-score on PhishGuard edge inference" },
  { n: "8K+", l: "Submissions ranked above in the iRage quant challenge" },
];

const marqueeItems = [
  "Builder",
  "ML Engineer",
  "Full-Stack Developer",
  "Open Source",
  "Product",
  "AWS AI/ML Scholar",
  "IIT Patna",
];

export default function Home() {
  return (
    <div className="relative bg-[var(--bg)] text-[var(--text)]">
      <Cursor />
      <ProgressBar />
      <Nav />

      {/* HERO */}
      <section
        id="top"
        className="relative grid min-h-screen grid-rows-[1fr_auto] overflow-hidden px-6 pb-16 sm:px-7 md:px-14 md:pb-20"
      >
        <div
          className="glow-pulse pointer-events-none absolute -right-32 -top-24 h-[600px] w-[600px] rounded-full md:h-[900px] md:w-[900px]"
          style={{
            background:
              "radial-gradient(circle, rgba(160,80,10,.35) 0%, rgba(100,50,5,.15) 40%, transparent 70%)",
          }}
        />

        <div
          className="fade-up absolute left-6 flex items-center gap-4 text-[10px] uppercase tracking-[0.18em] text-[var(--text-dim)] sm:left-7 md:left-14 md:gap-5 md:text-[11px]"
          style={{ top: "calc(28px + 72px)", animationDelay: "0.3s" }}
        >
          <span className="h-px w-7 bg-[var(--amber)] opacity-60 md:w-9" />
          DEC / 2026
        </div>

        <div className="relative z-10 flex flex-col justify-center pt-28 md:pt-32">
          <h1
            className="font-display font-bold text-[var(--cream)]"
            style={{
              fontSize: "clamp(64px, 16vw, 200px)",
              lineHeight: 0.9,
              letterSpacing: "-0.02em",
            }}
          >
            <span className="block overflow-hidden">
              <span className="word-inner block" style={{ animationDelay: "0.15s" }}>
                Anvitha
              </span>
            </span>
            <span className="block overflow-hidden">
              <span
                className="word-inner block italic text-[var(--amber)]"
                style={{ animationDelay: "0.28s" }}
              >
                PR.
              </span>
            </span>
          </h1>

          <div
            className="fade-up relative z-10 mt-10 flex justify-start md:mt-12 md:justify-end"
            style={{ animationDelay: "0.7s" }}
          >
            <p
              className="max-w-[460px] font-serif font-light leading-[1.65] text-[var(--text)] md:leading-[1.7]"
              style={{ fontSize: "clamp(16px, 1.6vw, 22px)" }}
            >
              Engineering undergrad at{" "}
              <em className="not-italic italic text-[var(--amber)]">IIT Patna</em>, building at the
              intersection of machine learning, full-stack engineering, and product development.
            </p>
          </div>
        </div>

        <div
          className="fade-up absolute bottom-8 left-6 flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-[var(--text-dim)] sm:left-7 md:bottom-11 md:left-14"
          style={{ animationDelay: "1.1s" }}
        >
          scroll
          <span className="h-px w-10 bg-[var(--amber-dim)] md:w-12" />
        </div>
      </section>

      {/* MARQUEE */}
      <div className="overflow-hidden border-y border-[var(--border)] py-[18px]">
        <div className="marquee-track flex w-max gap-0 whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map((w, i) => (
            <span
              key={i}
              className="flex items-center gap-5 px-9 font-serif text-[15px] italic tracking-wide text-[var(--text-dim)]"
            >
              {w}
              <span className="text-[10px] not-italic text-[var(--amber)]">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ABOUT */}
      <section id="about" className="relative overflow-hidden bg-[var(--bg2)] px-7 py-32 md:px-14">
        <div
          className="pointer-events-none absolute right-[-200px] top-1/2 h-[600px] w-[600px] -translate-y-1/2 rounded-full"
          style={{
            background: "radial-gradient(circle, var(--glow) 0%, transparent 70%)",
          }}
        />
        <Reveal>
          <div className="flex items-center gap-4 text-[10px] font-medium uppercase tracking-[0.22em] text-[var(--amber)]">
            01 — About
            <span className="h-px w-14 bg-[var(--amber)] opacity-40" />
          </div>
        </Reveal>

        <div className="mt-16 grid items-start gap-16 md:grid-cols-2 md:gap-24">
          <div>
            <Reveal>
              <h2
                className="font-display font-bold italic text-[var(--cream)]"
                style={{
                  fontSize: "clamp(36px, 4.5vw, 68px)",
                  lineHeight: 1.05,
                  letterSpacing: "-0.01em",
                }}
              >
                I build systems that learn, scale, and occasionally{" "}
                <span className="text-[var(--amber)]">gaslight</span> me.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-9 font-serif text-[17px] font-light leading-[1.85] text-[var(--text)] md:text-[18px]">
                The kind where a small lever moves a much bigger thing. ML engineer, product
                thinker, full-stack builder. Currently deep in AI agents and LLM internals —
                building, evaluating, and breaking them.
              </p>
              <p className="mt-4 font-serif text-[17px] font-light leading-[1.85] text-[var(--text)] md:text-[18px]">
                Civil Engineer by degree, programmer and builder by passion. I find the seam between
                physical and digital systems fascinating — and increasingly, it&apos;s all just data.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div
                className="grid grid-cols-2 gap-px bg-[var(--border)]"
                style={{ marginTop: "52px" }}
              >
                {stats.map((s) => (
                  <div
                    key={s.l}
                    className="bg-[var(--bg2)] p-7 transition-colors hover:bg-[#1a140e]"
                  >
                    <div
                      className="font-display font-bold text-[var(--amber)]"
                      style={{ fontSize: 52, lineHeight: 1, letterSpacing: "-0.03em" }}
                    >
                      <CountUp to={s.n} />
                    </div>
                    <div className="mt-2 text-[11px] font-light leading-snug tracking-wide text-[var(--text-dim)]">
                      {s.l}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="pt-2">
            <Reveal delay={0.1}>
              {(
                [
                  ["Currently", "B.Tech — IIT Patna"],
                  ["Graduating", "(Expected) May 2027"],
                  ["Location", "Bengaluru / Patna, IN"],
                  ["Status", "Open to work", true],
                  ["Email", "anvitha.gowda098@gmail.com"],
                ] as [string, string, boolean?][]
              ).map(([k, v, hi], i) => (
                <div
                  key={k}
                  className={`flex items-baseline justify-between border-b border-[var(--border)] py-[18px] font-serif text-base ${
                    i === 0 ? "border-t" : ""
                  }`}
                >
                  <span className="text-[10px] font-medium uppercase tracking-[0.15em] text-[var(--text-dim)]">
                    {k}
                  </span>
                  <span
                    className={`max-w-[55%] text-right ${hi ? "text-[var(--amber)]" : "text-[var(--cream)]"}`}
                  >
                    {v}
                  </span>
                </div>
              ))}
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-12">
                {(
                  [
                    ["Languages", ["Python", "C++", "JavaScript", "C", "HTML / CSS"]],
                    [
                      "AI / ML",
                      [
                        "PyTorch",
                        "TensorFlow",
                        "HuggingFace",
                        "LangChain",
                        "Scikit-learn",
                        "NumPy",
                        "Pandas",
                        "CrewAI",
                      ],
                    ],
                    [
                      "Cloud & Dev",
                      ["AWS", "Docker", "Terraform", "FastAPI", "React", "PostgreSQL", "MongoDB"],
                    ],
                  ] as [string, string[]][]
                ).map(([title, tags]) => (
                  <div key={title} className="mb-7">
                    <div className="mb-3.5 text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--text-dim)]">
                      {title}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {tags.map((t) => (
                        <span
                          key={t}
                          data-cursor
                          className="cursor-default border border-[rgba(212,137,58,0.18)] px-4 py-1.5 text-[11px] tracking-wide text-[var(--text-dim)] transition-all hover:-translate-y-0.5 hover:border-[var(--amber)] hover:bg-[rgba(212,137,58,0.05)] hover:text-[var(--amber)]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* WORK */}
      <section id="work" className="bg-[var(--bg)] px-7 py-32 md:px-14">
        <Reveal>
          <div className="flex items-center gap-4 text-[10px] font-medium uppercase tracking-[0.22em] text-[var(--amber)]">
            02 — Work
            <span className="h-px w-14 bg-[var(--amber)] opacity-40" />
          </div>
        </Reveal>
        <div className="mb-16 mt-16 flex flex-col items-start justify-between gap-2 md:flex-row md:items-end">
          <Reveal>
            <h2
              className="font-display font-bold text-[var(--cream)]"
              style={{ fontSize: "clamp(44px, 5vw, 72px)", lineHeight: 0.95, letterSpacing: "-0.02em" }}
            >
              Personal <em className="italic text-[var(--amber)]">Projects</em>
            </h2>
          </Reveal>
          <span
            className="font-serif font-light text-[rgba(212,137,58,0.15)]"
            style={{ fontSize: 72, letterSpacing: "-0.04em" }}
          >
            07
          </span>
        </div>

        <div>
          {projects.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.05}>
              <a
                href= {p.href}
                rel="noopener noreferrer"
                target="_blank"
                data-cursor
                className={`group relative grid cursor-pointer grid-cols-[48px_1fr_32px] items-start gap-9 border-t border-[var(--border)] py-11 transition-[padding] duration-500 hover:pl-5 ${
                  i === projects.length - 1 ? "border-b" : ""
                }`}
              >
                <span className="absolute inset-y-0 left-0 w-0.5 origin-top scale-y-0 bg-[var(--amber)] transition-transform duration-500 group-hover:scale-y-100" />
                <div className="pt-2 text-[10px] tracking-wider text-[var(--text-dim)]">{p.n}</div>
                <div>
                  <h3
                    className="mb-3.5 font-display font-bold text-[var(--cream)] transition-colors group-hover:text-[var(--amber)]"
                    style={{ fontSize: "clamp(26px, 2.5vw, 36px)", letterSpacing: "-0.01em" }}
                  >
                    {p.title}
                  </h3>
                  <p className="mb-5 max-w-[580px] font-serif text-base font-light leading-[1.8] text-[var(--text)]">
                    {p.blurb}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        className="border border-[rgba(212,137,58,0.12)] bg-[rgba(212,137,58,0.06)] px-3 py-1 text-[10px] tracking-wider text-[var(--text-dim)]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="self-center font-serif text-[22px] text-[var(--text-dim)] transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[var(--amber)]">
                  ↗
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="relative overflow-hidden bg-[var(--bg2)] px-7 py-32 md:px-14">
        <div
          className="pointer-events-none absolute bottom-0 left-[-200px] h-[500px] w-[500px] rounded-full"
          style={{ background: "radial-gradient(circle, var(--glow) 0%, transparent 70%)" }}
        />
        <Reveal>
          <div className="flex items-center gap-4 text-[10px] font-medium uppercase tracking-[0.22em] text-[var(--amber)]">
            03 — Experience
            <span className="h-px w-14 bg-[var(--amber)] opacity-40" />
          </div>
        </Reveal>
        <Reveal>
          <h2
            className="mb-16 mt-16 font-display font-bold text-[var(--cream)]"
            style={{ fontSize: "clamp(44px, 4.5vw, 68px)", letterSpacing: "-0.02em" }}
          >
            Where I&apos;ve <em className="italic text-[var(--amber)]">Worked</em>
          </h2>
        </Reveal>

        <div className="relative pl-7">
          <span className="absolute bottom-0 left-0 top-1.5 w-px bg-[var(--border)]" />
          {experience.map((e, i) => (
            <Reveal key={e.role} delay={i * 0.1}>
              <div
                className="group relative pl-[52px]"
                style={{ paddingBottom: i === experience.length - 1 ? 0 : 60 }}
              >
                <span className="absolute left-[-5px] top-2 h-[11px] w-[11px] rounded-full border border-[var(--amber-dim)] bg-[var(--bg2)] transition-all group-hover:border-[var(--amber)] group-hover:bg-[var(--amber)] group-hover:shadow-[0_0_12px_var(--amber)]" />
                <div className="mb-3 text-[10px] uppercase tracking-[0.15em] text-[var(--text-dim)]">
                  {e.date}
                </div>
                <div
                  className="font-display font-bold text-[var(--cream)]"
                  style={{ fontSize: 26, letterSpacing: "-0.01em" }}
                >
                  {e.role}
                </div>
                <div className="mb-4 font-serif text-base italic text-[var(--amber)]">{e.org}</div>
                <div className="font-serif text-base font-light leading-[1.85] text-[var(--text)]">
                  {e.desc}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section className="relative overflow-hidden bg-[var(--bg)] px-7 py-32 md:px-14">
        <div
          className="pointer-events-none absolute right-[-150px] top-1/2 h-[700px] w-[700px] -translate-y-1/2 rounded-full"
          style={{ background: "radial-gradient(circle, var(--glow) 0%, transparent 70%)" }}
        />
        <Reveal>
          <div className="flex items-center gap-4 text-[10px] font-medium uppercase tracking-[0.22em] text-[var(--amber)]">
            04 — Recognition
            <span className="h-px w-14 bg-[var(--amber)] opacity-40" />
          </div>
        </Reveal>
        <Reveal>
          <h2
            className="mb-16 mt-16 font-display font-bold text-[var(--cream)]"
            style={{ fontSize: "clamp(44px, 4.5vw, 68px)", letterSpacing: "-0.02em" }}
          >
            The <em className="italic text-[var(--amber)]">Ledger</em>
          </h2>
        </Reveal>

        <div className="grid gap-px bg-[var(--border)] md:grid-cols-2">
          {achievements.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.05}>
              <div className="group relative h-full overflow-hidden bg-[var(--bg)] p-12 transition-colors hover:bg-[var(--bg2)]">
                <span className="absolute right-8 top-7 text-[32px] opacity-10 transition-all group-hover:rotate-[8deg] group-hover:scale-110 group-hover:opacity-35">
                  {a.icon}
                </span>
                <div
                  className="mb-4 font-display font-bold italic text-[rgba(212,137,58,0.2)] transition-colors group-hover:text-[var(--amber)]"
                  style={{ fontSize: "clamp(40px, 4vw, 60px)", letterSpacing: "-0.03em" }}
                >
                  {a.rank}
                </div>
                <div className="mb-3 font-display text-[22px] font-bold text-[var(--cream)]">
                  {a.title}
                </div>
                <div className="font-serif text-[15px] font-light leading-[1.8] text-[var(--text)]">
                  {a.desc}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="relative overflow-hidden bg-[var(--bg2)] px-7 py-32 text-center md:px-14"
      >
        <div
          className="glow-pulse-slow pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background:
              "radial-gradient(ellipse, rgba(90,42,8,.55) 0%, rgba(60,28,5,.25) 40%, transparent 70%)",
          }}
        />
        <Reveal>
          <div className="text-[11px] uppercase tracking-[0.22em] text-[var(--text-dim)]">
            <span className="text-[var(--amber)]">✦</span> Let&apos;s Connect
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <h2
            className="relative z-10 mt-12 font-display font-bold text-[var(--cream)]"
            style={{ fontSize: "clamp(64px, 9vw, 130px)", lineHeight: 0.95, letterSpacing: "-0.03em" }}
          >
            Have an <em className="italic text-[var(--amber)]">idea</em>?
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <a
            href="mailto:anvitha.gowda098@gmail.com"
            data-cursor
            className="relative z-10 mt-12 inline-block border-b border-[rgba(212,137,58,0.5)] pb-1.5 font-serif font-semibold italic text-[var(--amber)] no-underline transition-opacity hover:opacity-70"
            style={{ fontSize: "clamp(20px, 2.2vw, 28px)" }}
          >
            anvitha.gowda098@gmail.com
          </a>
        </Reveal>
        <Reveal delay={0.3}>
          <div
            className="relative z-10 flex flex-col items-center justify-center gap-6 md:flex-row md:gap-8"
            style={{ marginTop: 52 }}
          >
            {(
              [
                ["LinkedIn ↗", "https://linkedin.com/in/anvithagowda098"],
                ["GitHub ↗", "https://github.com/anvithagowda098"],
              ] as [string, string][]
            ).map(([l, h], i, arr) => (
              <Fragment key={l}>
                <a
                  href={h}
                  target="_blank"          
                  rel="noopener noreferrer" 
                  className="text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--text-dim)] no-underline transition-colors hover:text-[var(--amber)]"
                >
                  {l}
                </a>
                {i < arr.length - 1 && (
                  <span className="hidden h-[3px] w-[3px] rounded-full bg-[var(--text-dim)] opacity-40 md:block" />
                )}
              </Fragment>
            ))}
          </div>
        </Reveal>
      </section>

      <footer className="flex flex-col items-center justify-between gap-5 border-t border-[var(--border)] bg-[var(--bg)] px-7 py-8 text-center md:flex-row md:px-14 md:text-left">
        <span className="text-[11px] font-light tracking-wide text-[var(--text-dim)]">
          © 2026 Anvitha PR — All rights reserved.
        </span>
        <div className="flex gap-7">
          <a
            href="#top"
            className="text-[11px] font-light uppercase tracking-wider text-[var(--text-dim)] no-underline transition-colors hover:text-[var(--amber)]"
          >
            Back to Top ↑
          </a>
          <a
            href="mailto:anvitha.gowda098@gmail.com"
             target="_blank"
             rel="noopener noreferrer"
            className="text-[11px] font-light uppercase tracking-wider text-[var(--text-dim)] no-underline transition-colors hover:text-[var(--amber)]"
          >
            Email
          </a>
          <a
            href="https://linkedin.com/in/anvithagowda098"
             target="_blank"
             rel="noopener noreferrer"
            className="text-[11px] font-light uppercase tracking-wider text-[var(--text-dim)] no-underline transition-colors hover:text-[var(--amber)]"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/anvithagowda098"
             target="_blank"
             rel="noopener noreferrer"
            className="text-[11px] font-light uppercase tracking-wider text-[var(--text-dim)] no-underline transition-colors hover:text-[var(--amber)]"
          >
            GitHub
          </a>
        </div>
        <span className="text-[11px] font-light italic tracking-wide text-[var(--text-dim)]">
          Built during fluid mechanics class.
        </span>
      </footer>
    </div>
  );
}
