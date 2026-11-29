import { useState } from 'react';
import SectionWrapper from '../common/SectionWrapper';
import { aboutData } from '../../data/portfolioData';
import './About.css';

// Dedicated About page at /about: Profile (2-column), Personal Details, Education timeline, Certifications
function About() {
  const [photoMissing, setPhotoMissing] = useState(false);

  return (
    <SectionWrapper
      id="about"
      title={aboutData.heading}
      subtitle={aboutData.subtitle}
      wide
    >
      <div className="about__sections">
        {/* 1. Profile Section (2-column on desktop, stacked with photo on top on mobile) */}
        <section className="about__section about__profile" aria-label="Profile overview">
          <div className="about__photo-wrap">
            <div className="about__photo-frame">
              {!photoMissing ? (
                <img
                  src={aboutData.photoUrl}
                  alt={aboutData.profile.name}
                  className="about__photo"
                  onError={() => setPhotoMissing(true)}
                />
              ) : (
                <div className="about__photo-placeholder">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 20c0-4 3.6-6 8-6s8 2 8 6" />
                  </svg>
                  <span className="about__photo-hint">
                    Add passport photo at <code>public/profile.jpg</code>
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="about__profile-info">
            <h3 className="about__name">{aboutData.profile.name}</h3>
            <p className="about__role">{aboutData.profile.role}</p>

            <div className="about__profile-meta">
              <span>{aboutData.profile.location}</span>
              <span aria-hidden="true">&bull;</span>
              <span>{aboutData.profile.education}</span>
            </div>

            <p className="about__description">{aboutData.profile.introduction}</p>
          </div>
        </section>

        {/* 2. Personal Details */}
        <section
          className="about__section about__section--details"
          aria-labelledby="about-details-heading"
        >
          <h3 id="about-details-heading" className="about__section-heading">
            {aboutData.personalDetailsHeading}
          </h3>

          <dl className="about__details-grid">
            {aboutData.details.map((item) => (
              <div key={item.label} className="about__detail-item">
                <dt className="about__label">{item.label}</dt>
                <dd className="about__value">{item.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* 3. Education Vertical Timeline */}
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
                  <p className="about__timeline-school">
                    {item.institution}
                    {item.stream ? ` · ${item.stream}` : ''}
                  </p>
                  <div className="about__timeline-meta">
                    <span className="about__badge about__badge--accent">{item.score}</span>
                    {item.status && <span className="about__badge">{item.status}</span>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 4. Certifications */}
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
