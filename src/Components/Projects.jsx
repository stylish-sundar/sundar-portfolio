const projects = [
  {
    number: "01",
    title: "Todo App",
    description:
      "A focused task manager built with React and Redux, with separate experiences for everyday users and admins.",
    tags: ["React", "Redux", "JavaScript"],
    theme: "project-peach",
    icon: "✓",
  },
  {
    number: "02",
    title: "Personal Portfolio",
    description:
      "A simple home for my work, interests, and the ideas I’m exploring as a frontend developer.",
    tags: ["React", "CSS", "Responsive"],
    theme: "project-lilac",
    icon: "✳",
  },
];

function Projects() {
  return (
    <section className="projects-section section-shell section-divider" id="projects">
      <div className="section-heading projects-heading">
        <div>
          <p className="eyebrow">02 / Selected work</p>
          <h2>Things I&apos;ve <span>made.</span></h2>
        </div>
        <p className="section-aside">A few projects, built with care and a lot of curiosity.</p>
      </div>

      <div className="project-grid">
        {projects.map((project) => (
          <article className={`project-card ${project.theme}`} key={project.number}>
            <div className="project-visual" aria-hidden="true">
              <span className="project-number">{project.number}</span>
              <div className="project-symbol">{project.icon}</div>
              <span className="project-visual-caption">DESIGNED TO BE USEFUL</span>
            </div>
            <div className="project-info">
              <div className="project-title-row">
                <h3>{project.title}</h3>
                <span aria-hidden="true" className="project-arrow">↗</span>
              </div>
              <p>{project.description}</p>
              <ul className="project-tags" aria-label={`${project.title} technologies`}>
                {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
