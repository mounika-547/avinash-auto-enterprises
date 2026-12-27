
import { useState } from "react";
import { Menu, X, Bike, ArrowUpRight } from "lucide-react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Spare Parts", href: "#products" },
    { label: "Products", href: "#brands" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="navbar">
      <div className="container nav-container">
        <a
          href="#home"
          className="brand-logo"
          onClick={() => setMenuOpen(false)}
        >
          <span className="logo-icon">
            <Bike size={25} />
          </span>

          <span className="logo-text">
            AVINASH
            <small>AUTO ENTERPRISES</small>
          </span>
        </a>

        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}

          <a
            href="https://wa.me/919866512244"
            target="_blank"
            rel="noreferrer"
            className="nav-contact"
          >
            Enquire Now <ArrowUpRight size={15} />
          </a>
        </nav>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>
    </header>
  );
};

export default Navbar;
