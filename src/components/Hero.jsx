function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-background-glow" />

      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-status">
            <span className="status-indicator" />
            Open to Software Development Opportunities
          </div>

          <p className="hero-greeting">Hello, I'm</p>

          <h1>
            Mbewu <span>Vukeya.</span>
          </h1>

          <h2>Junior Software Developer</h2>

          <p className="hero-description">
            Computer Science graduate focused on building practical
            digital solutions. I enjoy turning ideas into functional,
            reliable software through modern web technologies,
            backend development and database-driven applications.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              Explore My Work <span>↗</span>
            </a>

            <a
              href="/Mbewu_Vukeya_ATS_CV_Final.pdf"
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
            >
              Download CV <span>↓</span>
            </a>
          </div>

          <div className="hero-socials">
            <a
              href="https://github.com/vukeya111"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/mbewu-vukeya-b40755300/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>

            <a href="mailto:vukeyambewu11@gmail.com">
              Email ↗
            </a>
          </div>
        </div>

        <div className="hero-image-wrapper">
          <div className="hero-image-glow" />

          <div className="hero-image">
            <img
              src="/images/profile.png"
              alt="Mbewu Vukeya, Junior Software Developer"
            />
          </div>

          <div className="hero-image-caption">
            <span className="caption-line" />

            <div>
              <p>SOFTWARE DEVELOPER</p>
              <span>Building. Learning. Creating.</span>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-scroll">
        <span />
        Scroll to explore
      </div>
    </section>
  );
}

export default Hero;