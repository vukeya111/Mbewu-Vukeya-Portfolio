import projects from "../data/projects";

function ProjectCard({ project, featured = false, index }) {
  const initials = project.title
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 3);

  return (
    <article className={`project-card ${featured ? "featured-project" : "additional-project"}`}>
      <div className="project-visual">
        <div className="project-visual-grid" />
        <span className="project-index">
          PROJECT / {String(index).padStart(2, "0")}
        </span>

        <div className="project-monogram">{initials}</div>

        <span className="project-category">
          {project.category}
        </span>
      </div>

      <div className="project-content">
        <div className="project-heading">
          <h3>{project.title}</h3>
          <span>↗</span>
        </div>

        <p>{project.description}</p>

        <div className="project-technologies">
          {project.technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>

        <div className="project-links">
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer">
              GitHub <span>↗</span>
            </a>
          )}

          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer">
              Live Demo <span>↗</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function Projects() {
  const featuredProjects = projects.filter(
    (project) => project.category === "Featured"
  );

  const additionalProjects = projects.filter(
    (project) => project.category === "Additional"
  );

  return (
    <section className="projects section" id="projects">
      <div className="section-container">
        <div className="section-heading">
          <p className="section-label">03 — SELECTED WORK</p>
          <h2>Projects built around real problems.</h2>
          <p className="section-intro">
            A selection of applications and systems I've developed,
            contributed to and explored.
          </p>
        </div>

        <div className="projects-grid">
          {featuredProjects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              featured
              index={index + 1}
            />
          ))}
        </div>

        {additionalProjects.length > 0 && (
          <div className="additional-projects">
            <div className="additional-heading">
              <div>
                <span className="section-label">MORE EXPLORATIONS</span>
                <h3>Additional projects</h3>
              </div>
              <span>{String(additionalProjects.length).padStart(2, "0")} PROJECTS</span>
            </div>

            <div className="additional-project-grid">
              {additionalProjects.map((project, index) => (
                <ProjectCard
                  key={project.title}
                  project={project}
                  index={index + 4}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default Projects;