function Education() {
  return (
    <section className="education section" id="education">
      <div className="section-container">

        {/* Section introduction */}
        <div className="section-heading">
          <p className="section-label">EDUCATION</p>
          <h2>My academic background.</h2>
        </div>

        <div className="education-card">
          <div className="education-year">
            2026
          </div>

          <div className="education-content">
            <h3>Diploma in Computer Science</h3>

            <h4>
              Tshwane University of Technology
            </h4>

            <p>
              Faculty of Information and Communication Technology
            </p>

            <div className="education-details">
              <span>Software Development</span>
              <span>Programming</span>
              <span>Databases</span>
              <span>Web Development</span>
              <span>Networking</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Education;