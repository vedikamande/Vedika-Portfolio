import SectionWrapper from '../common/SectionWrapper';
import { aboutData } from '../../data/portfolioData';
import './About.css';

// Dedicated About page at /about containing About Me, Education timeline, and Certifications
function About() {
  return (
    <SectionWrapper
      id="about"
      title={aboutData.heading}
      subtitle={aboutData.subtitle}
      wide
    >
      <div className="about__sections">
        {/* 1. About Me */}
        <section className="about__section" aria-labelledby="about-intro-heading">
          <h3 id="about-intro-heading" className="about__section-heading">
            {aboutData.sectionLabel}
          </h3>

          <p className="about__description">{aboutData.description}</p>

          <dl className="about__list">
            {aboutData.details.map((item) => (
              <div key={item.label} className="about__row">
                <dt className="about__label">{item.label}</dt>
                <dd className="about__value">{item.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* 2. Education Vertical Timeline */}
        <section
          className="about__section about__section--education"
          aria-labelledby="about-education-heading"
        >
          <h3 id="about-education-heading" className="about__section-heading">
            {aboutData.educationHeading}
          </h3>

          <div className="about__timeline">
            {aboutData.educationTimeline.map((item, index) => (
              <article
                key={item.id}
                className="about__timeline-item"
                style={{ animationDelay: `${index * 0.07}s` }}
              >
                <div className="about__timeline-card">
                  <div className="about__timeline-top">
                    <h4 className="about__timeline-degree">{item.degree}</h4>
                    <span className="about__timeline-duration">{item.duration}</span>
                  </div>
                  <p className="about__timeline-school">{item.institution}</p>
                  <div className="about__timeline-meta">
                    {item.status && (
                      <span
                        className={`about__badge ${
                          item.status === 'Currently Pursuing' ? 'about__badge--accent' : ''
                        }`.trim()}
                      >
                        {item.status}
                      </span>
                    )}
                    <span className="about__badge">{item.score}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 3. Certifications */}
        <section
          className="about__section about__section--certifications"
          aria-labelledby="about-certifications-heading"
        >
          <h3 id="about-certifications-heading" className="about__section-heading">
            {aboutData.certificationsHeading}
          </h3>

          <div className="about__cert-grid">
            {aboutData.certifications.map((cert, index) => (
              <article
                key={cert.id}
                className="about__cert-card"
                style={{ animationDelay: `${index * 0.07}s` }}
              >
                <h4 className="about__cert-title">{cert.title}</h4>
                <ul className="about__cert-points">
                  {cert.points.map((point) => (
                    <li key={point} className="about__cert-point">
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      </div>
    </SectionWrapper>
  );
}

export default About;
