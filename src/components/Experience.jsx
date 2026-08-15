function Experience() {
  return (
    <section className="experience section" id="experience">
      <div className="section-container">

        {/* Section introduction */}
        <div className="section-heading">
          <p className="section-label">EXPERIENCE</p>
          <h2>Where I've gained practical experience.</h2>
        </div>

        <div className="experience-list">

          <article className="experience-card">
            <div className="experience-date">
              2026
            </div>

            <div className="experience-content">
              <h3>Software Development</h3>
              <h4>Academic & Personal Projects</h4>

              <p>
                Built and worked on software applications covering frontend
                development, backend services, databases and system
                integration.
              </p>

              <ul>
                <li>Developed applications using React and JavaScript.</li>
                <li>
                  Built backend functionality using Node.js, Express.js
                  and Java.
                </li>
                <li>
                  Worked with MySQL and PostgreSQL databases.
                </li>
                <li>
                  Used Git and GitHub for source-code management.
                </li>
              </ul>

              <div className="experience-tags">
                <span>React</span>
                <span>JavaScript</span>
                <span>Node.js</span>
                <span>Java</span>
                <span>SQL</span>
                <span>Git</span>
              </div>
            </div>
          </article>

          <article className="experience-card">
            <div className="experience-date">
              2026
            </div>

            <div className="experience-content">
              <h3>Technology & Development Programme</h3>
              <h4>Practical Learning Experience</h4>

              <p>
                Gained practical exposure to professional development
                environments while improving technical, problem-solving and
                teamwork skills.
              </p>

              <ul>
                <li>Worked on technical tasks and software projects.</li>
                <li>Collaborated with others to solve development problems.</li>
                <li>Applied programming knowledge to practical requirements.</li>
              </ul>

              <div className="experience-tags">
                <span>Problem Solving</span>
                <span>Teamwork</span>
                <span>Software Development</span>
              </div>
            </div>
          </article>

        </div>
      </div>
    </section>
  );
}

export default Experience;