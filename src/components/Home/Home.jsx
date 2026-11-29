import { Link } from 'react-router-dom';
import SocialLinks from '../common/SocialLinks';
import { homeButtonRows, portfolioInfo } from '../../data/portfolioData';
import './Home.css';

// Minimalist centered black-and-white homepage
function Home() {
  return (
    <section id="home" className="home page-enter">
      <div className="container home__content">
        <p className="home__greeting">{portfolioInfo.greeting}</p>
        <h1 className="home__title">{portfolioInfo.headline}</h1>
        <p className="home__role">{portfolioInfo.role}</p>

        {/* Navigation buttons routing to separate pages */}
        <nav className="home__nav" aria-label="Portfolio pages">
          {homeButtonRows.map((row, rowIndex) => (
            <div key={rowIndex} className="home__nav-row">
              {row.map((btn) => (
                <Link key={btn.id} to={btn.to} className="outline-btn">
                  {btn.label}
                </Link>
              ))}
            </div>
          ))}

          {/* Navigates to the dedicated /resume page */}
          <div className="home__nav-row">
            <Link to="/resume" className="outline-btn home__resume-btn">
              <span>Resume</span>
            </Link>
          </div>
        </nav>

        <div className="home__socials">
          <SocialLinks />
        </div>
      </div>
    </section>
  );
}

export default Home;
