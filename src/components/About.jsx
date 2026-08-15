function About() {
  return (
    <section className="about section" id="about">
      <div className="section-container">

        {/* Section introduction */}
        <div className="section-heading">
          <p className="section-label">ABOUT ME</p>
          <h2>A developer focused on building practical solutions.</h2>
        </div>

        <div className="about-content">

          {/* Main personal introduction */}
          <div className="about-text">
            <p>
              I'm Mbewu Vukeya, a Computer Science graduate with a strong
              interest in software development and technology.
            </p>

            <p>
              I enjoy developing applications that solve practical problems,
              from web applications and backend systems to database-driven
              solutions.
            </p>

            <p>
              My development experience includes React, JavaScript, Node.js,
              Java, SQL, PostgreSQL and Git. I also enjoy learning new
              technologies and applying them through personal and academic
              projects.
            </p>

            <p>
              I'm currently looking for an opportunity where I can contribute
              to a development team, gain professional experience and continue
              growing as a software developer.
            </p>
          </div>

          {/* Quick information cards */}
          <div className="about-highlights">

            <div className="highlight-card">
              <span>01</span>
              <h3>Computer Science</h3>
              <p>
                Diploma-level background in software development,
                programming and information technology.
              </p>
            </div>

            <div className="highlight-card">
              <span>02</span>
              <h3>Full-Stack Development</h3>
              <p>
                Experience working across frontend interfaces, backend
                services and databases.
              </p>
            </div>

            <div className="highlight-card">
              <span>03</span>
              <h3>Problem Solving</h3>
              <p>
                I enjoy turning real-world requirements into practical
                software solutions.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default About;