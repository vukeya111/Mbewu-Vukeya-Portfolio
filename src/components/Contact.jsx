function Contact() {
  return (
    <section className="contact section" id="contact">
      <div className="section-container">

        {/* Section introduction */}
        <div className="section-heading">
          <p className="section-label">CONTACT</p>
          <h2>Let's connect.</h2>
          <p className="contact-intro">
            I'm currently open to software development opportunities,
            internships and graduate roles.
          </p>
        </div>

        <div className="contact-content">

          {/* Contact information */}
          <div className="contact-info">
            <h3>Get in touch</h3>

            <p>
              If you'd like to discuss an opportunity, a project or
              collaboration, feel free to reach out.
            </p>

            <div className="contact-links">
              <a href="mailto:vukeyambewu11@gmail.com">
                Email
                <span>vukeyambewu11@gmail.com</span>
              </a>

              <a
                href="https://www.linkedin.com/in/mbewu-vukeya-b40755300/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
                <span>View my LinkedIn profile</span>
              </a>

              <a
                href="https://github.com/vukeya111/"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
                <span>View my projects</span>
              </a>
            </div>
          </div>

          {/* Contact form */}
          <form className="contact-form">
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Your name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Your email"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="6"
                placeholder="Your message"
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary">
              Send Message
            </button>
          </form>

        </div>
      </div>
    </section>
  );
}

export default Contact;