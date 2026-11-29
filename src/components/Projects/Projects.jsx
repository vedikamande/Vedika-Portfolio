import SectionWrapper from '../common/SectionWrapper';
import { projectsData } from '../../data/portfolioData';
import './Projects.css';

// Clean Projects page at /projects
function Projects() {
  return (
    <SectionWrapper
      id="projects"
      title={projectsData.heading}
      subtitle={projectsData.subtitle}
      wide
    >
      <div className="projects__grid">
        {projectsData.items.map((project, index) => (
          <article
            key={project.id}
            className="projects__item"
            style={{ animationDelay: `${index * 0.08}s` }}
          >
            <h3 className="projects__name">{project.name}</h3>
            <p className="projects__title">{project.title}</p>
            <p className="projects__description">{project.description}</p>

            <ul className="projects__tech" aria-label="Technologies used">
              {project.tech.map((item) => (
                <li key={item} className="projects__tech-tag">
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </SectionWrapper>
  );
}

export default Projects;
