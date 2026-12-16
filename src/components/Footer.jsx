const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-main">
          <a href="#home" className="footer-logo">
            M<span>.</span>Vukeya
          </a>

          <p>
            Building practical solutions through software,
            creativity and continuous learning.
          </p>

          <div className="footer-socials">
            <a href="https://github.com/vukeya111" target="_blank" rel="noreferrer">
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

        <div className="footer-navigation">
          <span>EXPLORE</span>

          <div>
            {footerLinks.map((link) => (
              <a href={link.href} key={link.label}>
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Mbewu Vukeya. All rights reserved.</p>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}

export default Footer;