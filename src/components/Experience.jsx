function Experience() {
  return (
    <section className="experience section" id="experience">
      <div className="section-container">
        <div className="section-heading">
          <p className="section-label">04 — EXPERIENCE</p>
          <h2>Learning through practical experience.</h2>
          <p className="section-intro">
            Applying my Computer Science background in a professional
            working environment.
          </p>
        </div>

        <div className="experience-list">
          <article className="experience-card">
            <div className="experience-date">
              <span>2026</span>
              <span className="experience-dot" />
            </div>

            <div className="experience-content">
              <span className="experience-type">WORK INTEGRATED LEARNING</span>

              <h3>Work Integrated Learning</h3>

              <h4>Transcend Corporate Advisors (Pty) Ltd</h4>

              <p>
                Practical workplace experience focused on applying
                academic knowledge, developing technical capabilities
                and gaining exposure to professional project work.
              </p>

              <ul>
                <li>
                  Applied software development knowledge to practical
                  system development activities.
                </li>
                <li>
                  Participated in the development and documentation
                  of software solutions.
                </li>
                <li>
                  Strengthened problem-solving, technical communication
                  and professional working skills.
                </li>
                <li>
                  Gained exposure to software development workflows
                  and collaborative project activities.
                </li>
              </ul>

              <div className="experience-tags">
                <span>Software Development</span>
                <span>System Analysis</span>
                <span>Documentation</span>
                <span>Problem Solving</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default Experience;