import SectionWrapper from '../common/SectionWrapper';
import { experienceData } from '../../data/portfolioData';
import './Experience.css';

// Dedicated Experience page at /experience
function Experience() {
  return (
    <SectionWrapper
      id="experience"
      title={experienceData.heading}
      subtitle={experienceData.subtitle}
    >
      <div className="experience__timeline">
        {experienceData.items.map((item) => (
          <article key={item.id} className="experience__item">
            <div className="experience__top">
              <h3 className="experience__project">{item.project}</h3>
              <span className="experience__duration">{item.duration}</span>
            </div>

            <p className="experience__meta">
              {item.role} &middot; {item.experienceType} &middot; Platform: {item.platform}
            </p>

            <p className="experience__description">{item.description}</p>

            <h4 className="experience__subheading">Key Responsibilities &amp; Achievements</h4>
            <ul className="experience__points">
              {item.responsibilities.map((point) => (
                <li key={point} className="experience__point">
                  {point}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </SectionWrapper>
  );
}

export default Experience;
