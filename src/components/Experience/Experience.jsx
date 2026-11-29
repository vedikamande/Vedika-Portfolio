import SectionWrapper from '../common/SectionWrapper';
import { experienceData } from '../../data/portfolioData';
import './Experience.css';

// Dedicated Experience page at /experience
function Experience() {
  return (
    <SectionWrapper id="experience" title={experienceData.heading}>
      <div className="experience__list">
        {experienceData.items.map((item, index) => (
          <article
            key={item.id}
            className="experience__card"
            style={{ animationDelay: `${index * 0.08}s` }}
          >
            <h3 className="experience__company">{item.company}</h3>
            <span className="experience__position">{item.position}</span>
            <p className="experience__description">{item.description}</p>
          </article>
        ))}
      </div>
    </SectionWrapper>
  );
}

export default Experience;
