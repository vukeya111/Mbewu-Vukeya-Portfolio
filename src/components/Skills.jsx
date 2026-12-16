const skillGroups = [
  {
    number: "01",
    title: "Frontend Development",
    description: "Building responsive and interactive user interfaces.",
    skills: ["HTML5", "CSS3", "JavaScript", "React", "TypeScript", "Next.js", "Vite", "Tailwind CSS"],
  },
  {
    number: "02",
    title: "Backend Development",
    description: "Developing application logic, services and APIs.",
    skills: ["Java", "Node.js", "Express.js", "REST APIs"],
  },
  {
    number: "03",
    title: "Database Development",
    description: "Working with relational databases and structured data.",
    skills: ["MySQL", "PostgreSQL", "SQL"],
  },
  {
    number: "04",
    title: "Tools & Workflow",
    description: "Tools used throughout the development lifecycle.",
    skills: ["Git", "GitHub", "VS Code", "npm", "Postman"],
  },
];

function Skills() {
  return (
    <section className="skills section" id="skills">
      <div className="section-container">
        <div className="section-heading">
          <p className="section-label">02 — TECHNICAL EXPERTISE</p>
          <h2>Tools and technologies behind my work.</h2>
          <p className="section-intro">
            Technologies I've worked with through software development,
            academic projects and practical application.
          </p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article className="skill-card" key={group.number}>
              <div className="skill-card-top">
                <span>{group.number}</span>
                <span className="skill-card-icon">↗</span>
              </div>

              <h3>{group.title}</h3>
              <p className="skill-description">{group.description}</p>

              <div className="skill-list">
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;