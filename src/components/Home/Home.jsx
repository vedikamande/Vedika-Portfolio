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

          {/* Opens actual PDF from public/resume.pdf in a new browser tab */}
          <div className="home__nav-row">
            <a
              href={portfolioInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Resume PDF in a new tab"
              className="outline-btn home__resume-btn"
            >
              <span>Resume</span>
              <svg
                className="home__resume-icon"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 11L11 5" />
                <path d="M6 5h5v5" />
              </svg>
            </a>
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
