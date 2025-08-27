import React, { useState } from "react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Contact", href: "#contact" }
  ];

  return (
    <nav className="navbar" style={{ background: 'transparent' }}>
      {/* Desktop Navigation */}
      <div className="navbar-desktop">
        <div className="navbar-logo">
          <span className="logo-text">BASSEM</span>
        </div>
        
        <div className="navbar-links">
          {navItems.map((item, index) => (
            <a
              key={index}
              href={item.href}
              className="nav-link"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector(item.href)?.scrollIntoView({
                  behavior: "smooth"
                });
              }}
            >
              {item.name}
            </a>
          ))}
        </div>

        <div className="navbar-contact">
          <button className="contact-btn">
            Let's Talk
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="navbar-mobile">
        <div className="mobile-header">
          <div className="navbar-logo">
            <span className="logo-text">BASSEM</span>
          </div>
          <button
            className="menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span className={isMenuOpen ? "open" : ""}></span>
            <span className={isMenuOpen ? "open" : ""}></span>
            <span className={isMenuOpen ? "open" : ""}></span>
          </button>
        </div>

        <div className={`mobile-menu ${isMenuOpen ? "active" : ""}`}>
          {navItems.map((item, index) => (
            <a
              key={index}
              href={item.href}
              className="mobile-nav-link"
              onClick={(e) => {
                e.preventDefault();
                setIsMenuOpen(false);
                document.querySelector(item.href)?.scrollIntoView({
                  behavior: "smooth"
                });
              }}
            >
              {item.name}
            </a>
          ))}
          <button className="mobile-contact-btn">
            Let's Talk
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
