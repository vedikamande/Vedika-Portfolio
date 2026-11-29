import SectionWrapper from '../common/SectionWrapper';
import { skillsData } from '../../data/portfolioData';
import { skillIcons } from './skillIcons';
import './Skills.css';

// Dedicated Skills page at /skills for a beginner-level Full Stack Developer portfolio
function Skills() {
  return (
    <SectionWrapper
      id="skills"
      title={skillsData.heading}
      subtitle={skillsData.subtitle}
      wide
    >
      <div className="skills__groups">
        {skillsData.categories.map((category, index) => (
          <section
            key={category.title}
            className="skills__group"
            style={{ animationDelay: `${index * 0.06}s` }}
          >
            <h3 className="skills__category">{category.title}</h3>

            <ul className="skills__list">
              {category.items.map((skill) => {
                const iconEntry = skillIcons[skill.id];

                return (
                  <li key={`${category.title}-${skill.name}`} className="skills__card">
                    {iconEntry && (
                      <span
                        className="skills__icon"
                        style={{ color: iconEntry.color }}
                      >
                        {iconEntry.svg}
                      </span>
                    )}
                    <span className="skills__name">{skill.name}</span>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </SectionWrapper>
  );
}

export default Skills;
