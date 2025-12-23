import './Navbar.css';
import { FaGlobe } from 'react-icons/fa';
import logo from '../../Assets/Nefrex_Logo.png';
import Button from '../button/Button.jsx';

const defaultLinks = [
  { label: 'The Problem', href: '#problem' },
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
];

const defaultActions = [
  <Button
    key="lang"
    mode="icon"
    variant="secondary"
    size="l"
    shape="rectangle"
    icon={FaGlobe}
    icon_pos="left"
  >
    AR
  </Button>,
  <Button key="cta" mode="default" variant="primary" size="l" shape="radius">
    Request Demo
  </Button>,
];

const Navbar = ({ links = defaultLinks, actions = defaultActions, onLogoClick }) => {
  return (
    <nav className="navbar">
      <button type="button" className="logo" aria-label="Nefrex home" onClick={onLogoClick}>
        <img
          src={logo}
          alt="Nefrex Logo"
          className="logoImage"
        />
      </button>

      <ul className="navLinks" aria-label="Primary navigation">
        {links.map(({ label, href }, index) => (
          <li key={`${label}-${index}`}>
            <a href={href}>{label}</a>
          </li>
        ))}
      </ul>

      <div className="actions">
        {actions}
      </div>
    </nav>
  );
};

export default Navbar;