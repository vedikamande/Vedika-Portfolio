import SectionWrapper from '../common/SectionWrapper';
import { educationData } from '../../data/portfolioData';
import './Education.css';

// Dedicated Education page at /education
function Education() {
  return (
    <SectionWrapper id="education" title={educationData.heading} subtitle={educationData.subtitle}>
      <div className="education__timeline">
        {educationData.items.map((item, index) => (
          <article
            key={item.id}
            className="education__item"
            style={{ animationDelay: `${index * 0.09}s` }}
          >
            <div className="education__top">
              <h3 className="education__degree">{item.degree}</h3>
              <span className="education__duration">{item.duration}</span>
            </div>

            <p className="education__institution">
              {item.institution}
              {item.stream ? ` · Stream: ${item.stream}` : ''}
            </p>

            <p className="education__score">{item.score}</p>
          </article>
        ))}
      </div>
    </SectionWrapper>
  );
}

export default Education;
