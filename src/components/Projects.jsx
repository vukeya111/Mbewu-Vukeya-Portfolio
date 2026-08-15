import projects from "../data/projects";

function Projects() {
  return (
    <section className="projects section" id="projects">
      <div className="section-container">

        {/* Section introduction */}
        <div className="section-heading">
          <p className="section-label">MY PROJECTS</p>
          <h2>Things I've built and worked on.</h2>
        </div>

        {/* Project cards */}
        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <div className="project-content">
                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-technologies">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                <div className="project-links">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub ↗
                  </a>

                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live Demo ↗
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects;