const skillGroups = [
  {
    title: "Frontend",
    skills: ["HTML", "CSS", "JavaScript", "React", "Vite"],
  },
  {
    title: "Backend",
    skills: ["Java", "Node.js", "Express.js"],
  },
  {
    title: "Databases",
    skills: ["MySQL", "PostgreSQL", "SQL"],
  },
  {
    title: "Tools & Development",
    skills: ["Git", "GitHub", "VS Code", "REST APIs"],
  },
];

function Skills() {
  return (
    <section className="skills section" id="skills">
      <div className="section-container">
        {/* Section introduction */}
        <div className="section-heading">
          <p className="section-label">MY SKILLS</p>
          <h2>Technologies I use to build software.</h2>
        </div>

        {/* Display each skill category */}
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <div className="skill-card" key={group.title}>
              <h3>{group.title}</h3>

              <div className="skill-list">
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;