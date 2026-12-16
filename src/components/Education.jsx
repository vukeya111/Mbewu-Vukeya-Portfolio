function Education() {
  const subjects = [
    "Software Development",
    "Mobile Development",
    "Business Analysis & Modelling",
    "Database Development",
    "Database Administration",
  ];

  return (
    <section className="education section" id="education">
      <div className="section-container">
        <div className="section-heading">
          <p className="section-label">05 — EDUCATION</p>
          <h2>The academic foundation behind my work.</h2>
        </div>

        <article className="education-card">
          <div className="education-year">
            <span>2026</span>
            <span>COMPLETED</span>
          </div>

          <div className="education-content">
            <span className="education-type">ACADEMIC QUALIFICATION</span>

            <h3>Diploma in Computer Science</h3>

            <h4>Tshwane University of Technology</h4>

            <p>
              Faculty of Information and Communication Technology
            </p>

            <div className="education-divider" />

            <span className="education-focus-label">
              AREAS OF STUDY
            </span>

            <div className="education-details">
              {subjects.map((subject) => (
                <span key={subject}>{subject}</span>
              ))}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

export default Education;