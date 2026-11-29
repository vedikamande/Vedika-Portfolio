import { Link } from 'react-router-dom';
import { homeButtons, portfolioInfo } from '../../data/portfolioData';
import './Navbar.css';

// Minimalist navigation bar component kept compatible with React Router
function Navbar() {
  return (
    <nav className="navbar" aria-label="Primary navigation">
      <div className="container navbar__inner">
        <Link to="/" className="navbar__brand">
          {portfolioInfo.name}
        </Link>

        <div className="navbar__links">
          {homeButtons.map((item) => (
            <Link key={item.id} to={item.to} className="outline-btn outline-btn--sm">
              {item.label}
            </Link>
          ))}
          <a
            href={portfolioInfo.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="outline-btn outline-btn--sm"
          >
            Resume
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
