import SectionWrapper from '../common/SectionWrapper';
import { educationData } from '../../data/portfolioData';
import './Education.css';

// Dedicated Education page at /education
function Education() {
  return (
    <SectionWrapper id="education" title={educationData.heading}>
      <div className="education__list">
        {educationData.items.map((item, index) => (
          <article
            key={item.id}
            className="education__card"
            style={{ animationDelay: `${index * 0.08}s` }}
          >
            <h3 className="education__degree">{item.degree}</h3>
            <p className="education__university">{item.university}</p>

            <div className="education__meta">
              <span className="education__badge">{item.duration}</span>
              <span
                className={`education__badge ${
                  item.status === 'Currently Pursuing' ? 'education__badge--active' : ''
                }`.trim()}
              >
                {item.status}
              </span>
            </div>
          </article>
        ))}
      </div>
    </SectionWrapper>
  );
}

export default Education;
