import SectionWrapper from '../common/SectionWrapper';
import { experienceData } from '../../data/portfolioData';
import './Experience.css';

// Dedicated Experience page at /experience showcasing academic/team project experience
function Experience() {
  return (
    <SectionWrapper
      id="experience"
      title={experienceData.heading}
      subtitle={experienceData.subtitle}
      wide
    >
      <div className="experience__timeline">
        {experienceData.items.map((item, index) => (
          <article
            key={item.id}
            className="experience__timeline-item"
            style={{ animationDelay: `${index * 0.08}s` }}
          >
            <div className="experience__card">
              <div className="experience__badges">
                <span className="experience__badge experience__badge--accent">
                  {item.experienceType}
                </span>
                <span className="experience__badge">Platform: {item.platform}</span>
              </div>

              <h3 className="experience__project">{item.project}</h3>
              <p className="experience__duration">{item.duration}</p>
              <p className="experience__role">
                <span className="experience__role-label">Role:</span> {item.role}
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
            </div>
          </article>
        ))}
      </div>
    </SectionWrapper>
  );
}

export default Experience;
