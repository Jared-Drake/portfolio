import Image from "next/image";

const GitHubIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="icon">
    <path
      fill="currentColor"
      d="M12 .7a11.5 11.5 0 0 0-3.64 22.42c.58.11.79-.25.79-.56v-2.23c-3.22.7-3.9-1.37-3.9-1.37-.52-1.34-1.28-1.7-1.28-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.57-.29-5.27-1.28-5.27-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.19-1.49 3.15-1.18 3.15-1.18.64 1.59.24 2.76.12 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.71 5.38-5.29 5.67.42.36.78 1.07.78 2.16v3.2c0 .31.21.68.8.56A11.5 11.5 0 0 0 12 .7Z"
    />
  </svg>
);

const projects = [
  {
    number: "01",
    type: "Full-stack web app",
    title: "Lava Island Waiver System",
    description:
      "A digital waiver platform designed to replace a repetitive paper-heavy process with faster guest check-in, dependable staff lookup, and a clearer experience for families.",
    detail:
      "Built multi-participant submissions, confirmation-code retrieval, name search, validation, and a staff-facing workflow across a React frontend and Spring Boot API.",
    tags: ["React", "Spring Boot", "MySQL", "REST API"],
    href: "https://github.com/Jared-Drake/lava-waiver-system",
  },
  {
    number: "02",
    type: "Java automation tool",
    title: "MapBot",
    description:
      "A Fabric client mod that automates a precise, multi-step Minecraft map-art placement workflow in unpredictable multiplayer conditions.",
    detail:
      "Combined Baritone pathing, waypoint logic, entity raycasts, distance checks, state-driven placement, and a live HUD for reliable operation and debugging.",
    tags: ["Java", "Fabric", "Baritone", "State Machines"],
    href: "https://github.com/Jared-Drake/mapbot",
  },
  {
    number: "03",
    type: "Distributed game systems",
    title: "Pirate Network",
    description:
      "A multiplayer server network spanning a Velocity proxy, lobby, and island servers, with shared player profiles and personal island creation.",
    detail:
      "Designed cross-server commands, persisted progression, protected build regions, and repeatable island generation across a modular Paper plugin architecture.",
    tags: ["Java", "Paper API", "Velocity", "Persistence"],
    href: "https://github.com/Jared-Drake/Pirate-Core-Plugin",
  },
  {
    number: "04",
    type: "2D game development",
    title: "Ninja Ascent",
    description:
      "A hand-drawn Godot game that shifts from a vertical platforming climb into a top-down boss arena with a multi-state enemy encounter.",
    detail:
      "Implemented movement, collectibles, moving platforms, projectiles, camera limits, dash effects, scene transitions, and a readable boss state machine.",
    tags: ["Godot 4", "GDScript", "Game AI", "2D Animation"],
  },
];

const skillGroups = [
  {
    title: "Languages",
    items: ["Java", "JavaScript", "Python", "C++", "C#", "SQL", "GDScript"],
  },
  {
    title: "Backend & data",
    items: ["Spring Boot", "REST APIs", "Node.js", "Express", "MySQL", "PostgreSQL"],
  },
  {
    title: "Frontend",
    items: ["React", "HTML", "CSS", "Tailwind CSS", "Responsive UI"],
  },
  {
    title: "Tools & platforms",
    items: ["Git", "GitHub", "Docker", "Linux", "Postman", "Render", "Godot"],
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="Jared Drake, home">
          <span className="monogram">JD</span>
          <span>Jared Drake</span>
        </a>
        <nav>
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="availability">
            <span aria-hidden="true" /> Open to junior software engineering roles
          </p>
          <h1 id="hero-title">
            I build <em>practical</em> software for real people.
          </h1>
          <p className="hero-intro">
            Recent B.S. Computer Science graduate building full-stack web
            systems, Java tools, and thoughtful game experiences.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">
              Explore my work <span aria-hidden="true">→</span>
            </a>
            <a
              className="button button-secondary"
              href="https://github.com/Jared-Drake"
              target="_blank"
              rel="noreferrer"
            >
              <GitHubIcon /> GitHub
            </a>
          </div>
          <p className="hand-note" aria-hidden="true">
            <span>↗</span> Thanks for stopping by.
          </p>
        </div>

        <a
          className="featured-card"
          href="https://github.com/Jared-Drake/lava-waiver-system"
          target="_blank"
          rel="noreferrer"
          aria-label="View the Lava Island Waiver System project on GitHub"
        >
          <div className="project-art-wrap">
            <Image
              src="/volcano-project.png"
              alt="Pixel-art volcanic island with palm trees and glowing lava"
              width="1200"
              height="675"
              priority
            />
          </div>
          <div className="featured-card-copy">
            <p className="eyebrow">Featured project</p>
            <h2>Lava Island Waiver System</h2>
            <div className="tag-row" aria-label="Technologies used">
              <span>React</span>
              <span>Spring Boot</span>
              <span>MySQL</span>
            </div>
          </div>
        </a>
      </section>

      <section className="work-section" id="work" aria-labelledby="work-title">
        <div className="section-heading">
          <p className="section-kicker">Selected work · 2026</p>
          <h2 id="work-title">Built by solving the problem in front of me.</h2>
          <p>
            From business workflows to multiplayer systems, I like projects
            where solid engineering makes a complicated experience feel simple.
          </p>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-card-topline">
                <span>{project.number}</span>
                <span>{project.type}</span>
              </div>
              <h3>{project.title}</h3>
              <p className="project-summary">{project.description}</p>
              <p className="project-detail">{project.detail}</p>
              <div className="project-footer">
                <ul aria-label={`${project.title} technologies`}>
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                {project.href ? (
                  <a href={project.href} target="_blank" rel="noreferrer">
                    View repository <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <span className="project-status">Case study coming soon</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section" id="about" aria-labelledby="about-title">
        <div className="about-intro">
          <p className="section-kicker">A little about me</p>
          <h2 id="about-title">I understand both sides of the software.</h2>
        </div>
        <div className="about-copy">
          <p className="about-lead">
            Before earning my B.S. in Computer Science, I spent years leading
            teams and improving operations in fast-moving customer environments.
          </p>
          <p>
            That background shapes how I build. I think about the person using
            the software, the teammate maintaining it, and the messy real-world
            process behind the requirement—not just the happy path on a screen.
          </p>
          <p>
            I&apos;m now looking for a junior software engineering role where I can
            contribute, learn from an experienced team, and keep turning practical
            problems into dependable products.
          </p>
          <div className="about-facts" aria-label="Quick facts">
            <span>Based in Colorado</span>
            <span>B.S. Computer Science</span>
            <span>Open to junior SWE roles</span>
          </div>
        </div>
      </section>

      <section className="skills-section" aria-labelledby="skills-title">
        <div className="skills-heading">
          <p className="section-kicker">The workshop</p>
          <h2 id="skills-title">Tools I build with.</h2>
          <p>
            I care more about choosing the right tool and understanding the
            system than collecting logos, but these are the technologies I&apos;ve
            used to ship working projects.
          </p>
        </div>
        <div className="skill-grid">
          {skillGroups.map((group, index) => (
            <article className="skill-card" key={group.title}>
              <span className="skill-number">0{index + 1}</span>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="approach-section" aria-labelledby="approach-title">
        <div className="section-heading compact">
          <p className="section-kicker">How I work</p>
          <h2 id="approach-title">Curious, practical, and easy to work with.</h2>
        </div>
        <div className="approach-grid">
          <article>
            <span aria-hidden="true">01</span>
            <h3>Start with the user</h3>
            <p>I learn the actual workflow before deciding what the software should do.</p>
          </article>
          <article>
            <span aria-hidden="true">02</span>
            <h3>Make the system visible</h3>
            <p>I use clear states, useful feedback, and readable code to make behavior easier to trust.</p>
          </article>
          <article>
            <span aria-hidden="true">03</span>
            <h3>Iterate without ego</h3>
            <p>I test, document what I learn, and treat feedback as part of building a better product.</p>
          </article>
        </div>
      </section>

      <section className="contact-section" id="contact" aria-labelledby="contact-title">
        <p className="section-kicker">Let&apos;s connect</p>
        <h2 id="contact-title">Have a useful problem worth solving?</h2>
        <p>
          I&apos;m open to junior software engineering opportunities, collaborative
          projects, and conversations with people who care about thoughtful software.
        </p>
        <a
          className="button contact-button"
          href="https://github.com/Jared-Drake"
          target="_blank"
          rel="noreferrer"
        >
          Find me on GitHub <GitHubIcon />
        </a>
        <p className="contact-note">Résumé and additional project details available on request.</p>
      </section>

      <footer>
        <a className="brand footer-brand" href="#top" aria-label="Back to top">
          <span className="monogram">JD</span>
          <span>Jared Drake</span>
        </a>
        <p>Designed and built with care · 2026</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}
