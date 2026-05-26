import {
  ArrowUpRight,
  Bot,
  BrainCircuit,
  BriefcaseBusiness,
  GitBranch,
  Layers3,
  Mail,
  PanelsTopLeft,
  RadioTower,
  Smartphone,
  TerminalSquare,
} from "lucide-react";

const focusAreas = ["MCP Servers", "TypeScript", "RAG", "Mobile AI", "Developer Tools"];

const snapshots = [
  {
    icon: Smartphone,
    title: "Mobile Foundation",
    text: "iOS, Flutter and mobile architecture shaped by practical product work.",
  },
  {
    icon: BrainCircuit,
    title: "AI Engineering",
    text: "MCP servers, RAG workflows, automation and LLM APIs applied to developer tools.",
  },
  {
    icon: PanelsTopLeft,
    title: "Product Mindset",
    text: "Useful tools, clear demos and documentation that make technical work easier to evaluate.",
  },
];

const projects = [
  {
    name: "mcp-mobile-toolkit",
    tag: "MCP",
    status: "Planned",
    description:
      "A TypeScript MCP server for mobile triage, release checks, build logs and regression planning.",
    href: "https://github.com/carolsantossilva/mcp-mobile-toolkit",
    featured: true,
  },
  {
    name: "mobile-rag-assistant",
    tag: "RAG",
    status: "Planned",
    description:
      "Ask questions across mobile docs, changelogs, troubleshooting notes and release artifacts.",
    href: "https://github.com/carolsantossilva/mobile-rag-assistant",
  },
  {
    name: "releasepilot-ai",
    tag: "Product",
    status: "Planned",
    description:
      "An AI release assistant that turns product changes, risks and QA signals into sharper release notes.",
    href: "https://github.com/carolsantossilva/releasepilot-ai",
  },
  {
    name: "sandbox",
    tag: "Learning Lab",
    status: "Active",
    description:
      "A public lab for TypeScript, MCP, AI tooling and mobile engineering experiments.",
    href: "https://github.com/carolsantossilva/sandbox",
  },
  {
    name: "budget-app",
    tag: "Mobile",
    status: "Candidate",
    description:
      "A mobile finance project candidate for a cleaner README, screenshots and product positioning.",
    href: "https://github.com/carolsantossilva/budget-app",
  },
];

const stack = [
  "Swift",
  "Flutter",
  "React Native",
  "TypeScript",
  "Node.js",
  "MCP",
  "RAG",
  "OpenAI APIs",
  "Zod",
  "Vitest",
];

export function App() {
  return (
    <main className="min-h-screen overflow-hidden">
      <nav className="site-shell site-nav" aria-label="Primary navigation">
        <a href="#focus">Focus</a>
        <a href="#build">What I build</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>

      <section className="hero-band" aria-labelledby="hero-title">
        <div className="site-shell hero-grid">
          <aside className="profile-panel" aria-label="Profile summary">
            <div className="avatar-frame">
              <img
                src="https://github.com/carolsantossilva.png"
                alt="Carol Santos Silva GitHub avatar"
                className="avatar"
              />
            </div>

            <p className="kicker">GitHub Profile</p>
            <h1 id="hero-title">Carol Santos Silva</h1>
            <p className="profile-copy">
              Mobile developer building AI tools, MCP servers and TypeScript products.
            </p>

            <div className="profile-actions" aria-label="Primary links">
              <a href="#projects" className="button button-dark">
                <Layers3 size={17} aria-hidden="true" />
                <span>View Projects</span>
              </a>
              <a href="https://github.com/carolsantossilva" className="icon-button" aria-label="GitHub">
                <GitBranch size={19} aria-hidden="true" />
              </a>
              <a href="https://www.linkedin.com/in/seu-linkedin/" className="icon-button" aria-label="LinkedIn">
                <BriefcaseBusiness size={19} aria-hidden="true" />
              </a>
              <a href="mailto:seu-email@exemplo.com" className="icon-button" aria-label="Contact">
                <Mail size={19} aria-hidden="true" />
              </a>
            </div>
          </aside>

          <div className="statement">
            <p className="kicker">Mobile foundation, AI direction.</p>
            <h2>Building useful tools at the edge of mobile and AI.</h2>
            <p>
              This portfolio tracks a shift from mobile engineering into MCP servers, RAG workflows
              and product-shaped TypeScript systems.
            </p>
          </div>
        </div>
      </section>

      <section className="site-shell focus-strip" id="focus" aria-label="Current focus">
        <div className="focus-lead">
          <RadioTower size={20} aria-hidden="true" />
          <span>Current focus</span>
        </div>
        <div className="focus-list">
          {focusAreas.map((area) => (
            <span key={area}>{area}</span>
          ))}
        </div>
      </section>

      <section className="site-shell snapshot-section" id="build" aria-labelledby="build-title">
        <div className="compact-heading">
          <p className="kicker">What I build</p>
          <h2 id="build-title">Practical systems across mobile, AI and product tooling.</h2>
        </div>

        <div className="snapshot-grid">
          {snapshots.map((item) => {
            const Icon = item.icon;
            return (
              <article className="snapshot" key={item.title}>
                <Icon size={23} aria-hidden="true" />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="site-shell stack-section" aria-label="Stack">
        <div>
          <p className="kicker">Stack</p>
          <h2>Mobile craft, TypeScript systems and AI workflows.</h2>
        </div>
        <ul className="stack-list">
          {stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="projects-band" id="projects" aria-labelledby="projects-title">
        <div className="site-shell">
          <div className="section-heading">
            <div>
              <p className="kicker">Selected work</p>
              <h2 id="projects-title">Projects that define the new profile.</h2>
            </div>
            <a href="https://github.com/carolsantossilva" className="button">
              <GitBranch size={17} aria-hidden="true" />
              <span>GitHub</span>
            </a>
          </div>

          <div className="project-list">
            {projects.map((project, index) => (
              <a
                className={`project-card${project.featured ? " project-card-featured" : ""}`}
                href={project.href}
                key={project.name}
              >
                <span className="project-number">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <div className="project-meta">
                    <span>{project.tag}</span>
                    <span>{project.status}</span>
                  </div>
                  <h3>{project.name}</h3>
                </div>
                <p>{project.description}</p>
                <span className="project-link">
                  Repository <ArrowUpRight size={16} aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="site-shell signal-section" aria-label="Working signal">
        <div className="signal-copy">
          <p className="kicker">Positioning</p>
          <h2>From mobile implementation to AI-assisted engineering systems.</h2>
        </div>
        <div className="signal-grid">
          <div>
            <Bot size={22} aria-hidden="true" />
            <strong>MCP servers</strong>
            <span>Automating repetitive mobile engineering tasks.</span>
          </div>
          <div>
            <TerminalSquare size={22} aria-hidden="true" />
            <strong>TypeScript products</strong>
            <span>Small, usable tools with demos and documentation.</span>
          </div>
        </div>
      </section>

      <footer className="site-shell footer" id="contact">
        <p>Carol Santos Silva</p>
        <a href="mailto:seu-email@exemplo.com">seu-email@exemplo.com</a>
      </footer>
    </main>
  );
}
