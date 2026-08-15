import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the mobile menu after selecting a section
  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">

        <a href="#home" className="logo">
          Mbewu
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          ☰
        </button>

        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          <li>
            <a href="#about" onClick={handleLinkClick}>
              About
            </a>
          </li>

          <li>
            <a href="#skills" onClick={handleLinkClick}>
              Skills
            </a>
          </li>

          <li>
            <a href="#education" onClick={handleLinkClick}>
              Education
            </a>
          </li>

          <li>
            <a href="#projects" onClick={handleLinkClick}>
              Projects
            </a>
          </li>

          <li>
            <a href="#experience" onClick={handleLinkClick}>
              Experience
            </a>
          </li>

          <li>
            <a href="#contact" onClick={handleLinkClick}>
              Contact
            </a>
          </li>
        </ul>

      </div>
    </nav>
  );
}

export default Navbar;