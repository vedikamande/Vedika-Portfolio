import { useState } from 'react';
import SectionWrapper from '../common/SectionWrapper';
import { aboutData } from '../../data/portfolioData';
import './About.css';

// Dedicated About page at /about
function About() {
  const [photoMissing, setPhotoMissing] = useState(false);

  return (
    <SectionWrapper id="about" title={aboutData.heading} subtitle={aboutData.subtitle}>
      <div className="about__sections">
        {/* 1. Profile Section */}
        <section className="about__profile" aria-label="Profile overview">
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
                  <span>Photo unavailable</span>
                </div>
              )}
            </div>
          </div>

          <div className="about__profile-info">
            <h3 className="about__name">{aboutData.profile.name}</h3>
            <p className="about__role">{aboutData.profile.role}</p>
            <p className="about__meta">
              {aboutData.profile.location} &middot; {aboutData.profile.education}
            </p>
            <p className="about__description">{aboutData.profile.introduction}</p>
          </div>
        </section>

        {/* 2. Personal Details */}
        <section className="about__block" aria-labelledby="about-details-heading">
          <h3 id="about-details-heading" className="about__subheading">
            {aboutData.personalDetailsHeading}
          </h3>

          <dl className="about__details-grid">
            {aboutData.details.map((item) => (
              <div key={item.label} className="about__detail-row">
                <dt className="about__label">{item.label}</dt>
                <dd className="about__value">{item.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* 3. Education Timeline */}
        <section className="about__block" aria-labelledby="about-education-heading">
          <h3 id="about-education-heading" className="about__subheading">
            {aboutData.educationHeading}
          </h3>

          <div className="about__timeline">
            {aboutData.educationTimeline.map((item) => (
              <article key={item.id} className="about__timeline-item">
                <div className="about__timeline-top">
                  <h4 className="about__timeline-degree">{item.degree}</h4>
                  <span className="about__timeline-duration">{item.duration}</span>
                </div>
                <p className="about__timeline-school">
                  {item.institution}
                  {item.stream ? ` · ${item.stream}` : ''}
                </p>
                <p className="about__timeline-score">
                  <span>{item.score}</span>
                  {item.status && (
                    <span className="about__timeline-status"> &middot; {item.status}</span>
                  )}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* 4. Certifications */}
        <section className="about__block" aria-labelledby="about-certifications-heading">
          <h3 id="about-certifications-heading" className="about__subheading">
            {aboutData.certificationsHeading}
          </h3>

          <div className="about__cert-grid">
            {aboutData.certifications.map((cert) => (
              <article key={cert.id} className="about__cert-item">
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
