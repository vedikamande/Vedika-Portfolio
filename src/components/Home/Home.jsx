import { portfolioInfo } from '../../data/portfolioData';
import './Home.css';

// Starter hero section shell
function Home() {
  return (
    <section id="home" className="section home fade-in">
      <div className="container home__content">
        <p className="home__badge">Portfolio Setup Ready</p>
        <h1 className="home__title">
          Hi, I&apos;m <span className="gradient-text">{portfolioInfo.name}</span>
        </h1>
        <p className="home__subtitle">
          Welcome to my developer portfolio starter template built with React, Vite, and CSS3.
        </p>
      </div>
    </section>
  );
}

export default Home;
