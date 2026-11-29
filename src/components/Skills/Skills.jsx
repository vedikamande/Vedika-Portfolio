import SectionWrapper from '../common/SectionWrapper';
import { skillsData } from '../../data/portfolioData';
import './Skills.css';

// Dedicated Skills page at /skills
function Skills() {
  return (
    <SectionWrapper id="skills" title={skillsData.heading}>
      <div className="skills__groups">
        {skillsData.categories.map((category, index) => (
          <section
            key={category.title}
            className="skills__group"
            style={{ animationDelay: `${index * 0.06}s` }}
          >
            <h3 className="skills__category">{category.title}</h3>
            <ul className="skills__list">
              {category.items.map((skill) => (
                <li key={skill} className="skills__tag">
                  {skill}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </SectionWrapper>
  );
}

export default Skills;
