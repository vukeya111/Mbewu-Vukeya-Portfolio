function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">

        {/* Availability status */}
        <p className="hero-status">
          Open to Software Development Opportunities
        </p>

        <p className="hero-greeting">Hi, I'm</p>

        <h1>Mbewu Vukeya</h1>

        <h2>Junior Software Developer</h2>

        <p className="hero-description">
          Computer Science graduate passionate about building practical
          software solutions using modern frontend and backend technologies.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn btn-primary">
            View My Projects
          </a>

           <a
              href="/Mbewu_Vukeya_Resume!.pdf"
              target="_blank"
              rel="noreferrer"
               className="btn btn-secondary"
>
  Download CV
</a>
        </div>

        <div className="hero-socials">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>

          <a href="mailto:vukeyambewu11@gmail.com">
            Email
          </a>
        </div>

      </div>
    </section>
  );
}

export default Hero;