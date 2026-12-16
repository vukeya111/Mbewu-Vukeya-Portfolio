function About() {
  const highlights = [
    {
      number: "01",
      title: "Education",
      description: "Diploma in Computer Science",
      detail: "Tshwane University of Technology · Completed 2026",
    },
    {
      number: "02",
      title: "Development",
      description: "Full-Stack Application Development",
      detail: "Building frontend interfaces, backend services and database-driven systems.",
    },
    {
      number: "03",
      title: "Professional Focus",
      description: "Software Engineering",
      detail: "Writing maintainable code and developing practical solutions to real problems.",
    },
  ];

  return (
    <section className="about section" id="about">
      <div className="section-container">
        <div className="about-top">
          <div className="section-heading">
            <p className="section-label">01 — ABOUT ME</p>
            <h2>
              Turning ideas into
              <span> meaningful software.</span>
            </h2>
          </div>

          <p className="about-intro">
            A Computer Science graduate with an interest in building
            useful technology, solving problems and continuously
            improving as a software developer.
          </p>
        </div>

        <div className="about-layout">
          <div className="about-main">
            <span className="about-eyebrow">MY BACKGROUND</span>

            <h3>
              I enjoy building software that makes a difference.
            </h3>

            <div className="about-text">
              <p>
                I'm Mbewu Vukeya, a Computer Science graduate from
                Tshwane University of Technology. My academic
                background has equipped me with a foundation in
                software development, programming, database
                development and systems analysis.
              </p>

              <p>
                I enjoy working across the software development
                process, from designing user interfaces to building
                backend functionality and working with databases.
                I particularly enjoy turning requirements into
                practical applications.
              </p>

              <p>
                Through academic, personal and practical development
                projects, I've worked with technologies including
                React, JavaScript, Node.js, Java, PostgreSQL and MySQL.
                Each project gives me an opportunity to strengthen
                my technical skills and improve how I approach
                software engineering.
              </p>

              <p>
                I'm looking to grow within a professional development
                environment where I can contribute, collaborate with
                experienced developers and build software that solves
                meaningful problems.
              </p>
            </div>

            <a href="#projects" className="about-link">
              Explore my projects <span>↗</span>
            </a>
          </div>

          <div className="about-highlights">
            <div className="about-highlights-header">
              <span>PROFILE OVERVIEW</span>
              <span className="about-indicator">●</span>
            </div>

            {highlights.map((item) => (
              <article className="about-highlight" key={item.number}>
                <span className="highlight-number">{item.number}</span>

                <div>
                  <span className="highlight-label">{item.title}</span>
                  <h4>{item.description}</h4>
                  <p>{item.detail}</p>
                </div>

                <span className="highlight-arrow">↗</span>
              </article>
            ))}

            <div className="about-bottom-note">
              <span className="note-line" />
              <p>Curious by nature. Driven by problem-solving.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;