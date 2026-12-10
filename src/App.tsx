import { ArrowUpRight, BriefcaseBusiness, GitBranch, Layers3, Mail } from "lucide-react";

const github = "https://github.com/carolsantossilva";
const linkedin = "https://www.linkedin.com/in/ana-carolina-ssilva";
const email = "ana.carolinasantos@icloud.com";

const projects = [
  {
    name: "Workbench",
    tag: "Developer tool",
    description: "A command-line tool for running AI coding workflows locally, with controls on what the agent can access.",
    href: "https://github.com/carolsantossilva/cli-workbench",
  },
  {
    name: "Sandbox",
    tag: "Experiments",
    description: "A mix of iOS exercises and small TypeScript experiments, including a first pass at an MCP server.",
    href: "https://github.com/carolsantossilva/sandbox",
  },
];

export function App() {
  return (
    <>
      <nav className="site-shell site-nav" aria-label="Primary navigation">
        <a href="#projects">Projects</a>
        <a href="#posts">Posts</a>
        <a href="#contact">Contact</a>
      </nav>

      <main className="min-h-screen overflow-hidden">
        <section className="hero-band" aria-labelledby="hero-title">
          <div className="site-shell hero-grid">
            <div className="profile-panel">
              <div className="avatar-frame">
                <img
                  src="https://github.com/carolsantossilva.png"
                  alt=""
                  width="215"
                  height="215"
                  className="avatar"
                />
              </div>
              <h1 id="hero-title">Carol Santos Silva</h1>
              <p className="profile-copy">Software developer</p>
              <div className="profile-actions" aria-label="Profile links">
                <a href="#projects" className="button button-dark">
                  <Layers3 size={17} aria-hidden="true" />
                  <span>View projects</span>
                </a>
                <a href={github} className="icon-button" aria-label="GitHub">
                  <GitBranch size={19} aria-hidden="true" />
                </a>
                <a href={linkedin} className="icon-button" aria-label="LinkedIn">
                  <BriefcaseBusiness size={19} aria-hidden="true" />
                </a>
                <a href={`mailto:${email}`} className="icon-button" aria-label="Email Carol">
                  <Mail size={19} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="statement">
              <h2>Hi, I'm Carol.</h2>
              <p>I've spent most of my career building mobile apps. This is where I share side projects and write about what I'm trying out.</p>
            </div>
          </div>
        </section>

        <section className="projects-band" id="projects" aria-labelledby="projects-title">
          <div className="site-shell">
            <div className="section-heading">
              <h2 id="projects-title">Projects</h2>
              <a href={github} className="button">
                <GitBranch size={17} aria-hidden="true" />
                <span>GitHub</span>
              </a>
            </div>

            <div className="project-list">
              {projects.map((project, index) => (
                <a
                  className={`project-card${index === 0 ? " project-card-featured" : ""}`}
                  href={project.href}
                  key={project.name}
                >
                  <span className="project-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <div className="project-meta"><span>{project.tag}</span></div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <span className="project-link">
                    Repository <ArrowUpRight size={16} aria-hidden="true" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="site-shell posts-section" id="posts" aria-labelledby="posts-title">
          <h2 id="posts-title">Posts</h2>
          <p>No posts yet.</p>
        </section>
      </main>

      <footer className="site-shell footer" id="contact">
        <p>Carol Santos Silva</p>
        <a href={`mailto:${email}`}>{email}</a>
      </footer>
    </>
  );
}
