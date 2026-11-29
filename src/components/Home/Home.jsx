import { Link } from 'react-router-dom';
import SocialLinks from '../common/SocialLinks';
import { homeButtons, portfolioInfo } from '../../data/portfolioData';
import './Home.css';

// Clean, beginner-friendly Home page at /
function Home() {
  return (
    <section id="home" className="home page-enter">
      <div className="container home__content">
        <h1 className="home__title">{portfolioInfo.headline}</h1>
        <p className="home__role">{portfolioInfo.role}</p>
        <p className="home__intro">{portfolioInfo.shortIntro}</p>

        <nav className="home__nav" aria-label="Portfolio sections">
          {homeButtons.map((btn) => (
            <Link key={btn.id} to={btn.to} className="outline-btn">
              {btn.label}
            </Link>
          ))}
        </nav>

        <div className="home__socials">
          <SocialLinks />
        </div>
      </div>
    </section>
  );
}

export default Home;
