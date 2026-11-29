import SectionWrapper from '../common/SectionWrapper';
import { educationData } from '../../data/portfolioData';
import './Education.css';

// Dedicated Education page at /education displaying all four qualifications in a vertical timeline
function Education() {
  return (
    <SectionWrapper
      id="education"
      title={educationData.heading}
      subtitle={educationData.subtitle}
      wide
    >
      <div className="education__timeline">
        {educationData.items.map((item, index) => (
          <article
            key={item.id}
            className="education__timeline-item"
            style={{ animationDelay: `${index * 0.08}s` }}
          >
            <div className="education__card">
              <div className="education__top">
                <h3 className="education__degree">{item.degree}</h3>
                <span className="education__duration">{item.duration}</span>
              </div>

              <p className="education__institution">{item.institution}</p>
              {item.stream && (
                <p className="education__stream">Stream: {item.stream}</p>
              )}

              <div className="education__meta">
                <span className="education__score">{item.score}</span>
                {item.status && (
                  <span className="education__status">{item.status}</span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </SectionWrapper>
  );
}

export default Education;
