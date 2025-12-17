import './Navbar.css';
import logo from '../../Assets/Nefrex_Logo.png';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">
        <img
          src={logo}
          alt="Nefrex Logo"
          className="logoImage"
        />
      </div>

      <ul className="navLinks">
        <li><a href="#problem">The Problem</a></li>
        <li><a href="#features">Features</a></li>
        <li><a href="#how-it-works">How It Works</a></li>
      </ul>

      <div className="actions">
        <button className="langToggle">
          🌐 AR
        </button>
        <button className="ctaButton">
          Request Demo
        </button>
      </div>
    </nav>
  );
};

export default Navbar;