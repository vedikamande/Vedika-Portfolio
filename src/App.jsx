import Navbar from './components/Navbar/Navbar';
import Home from './components/Home/Home';
import About from './components/About/About';
import Skills from './components/Skills/Skills';
import Education from './components/Education/Education';
import Projects from './components/Projects/Projects';
import Experience from './components/Experience/Experience';
import Contact from './components/Contact/Contact';
import { portfolioInfo } from './data/portfolioData';
import './App.css';

const CURRENT_YEAR = new Date().getFullYear();

function App() {
  return (
    <div className="app">
      <Navbar />

      <main className="main-content">
        <Home />
        <About />
        <Skills />
        <Education />
        <Projects />
        <Experience />
        <Contact />
      </main>

      <footer className="footer">
        <div className="container">
          <p>
            &copy; {CURRENT_YEAR} {portfolioInfo.name}. Built with React &amp; Vite.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
