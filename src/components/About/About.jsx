import SectionWrapper from '../common/SectionWrapper';
import { aboutData } from '../../data/portfolioData';
import './About.css';

// Dedicated About Me page at /about matching the 5-section structure
function About() {
  const {
    eyebrow,
    heading,
    subtitle,
    photoUrl,
    profile,
    experienceHeading,
    experience,
    educationHeading,
    educationCards,
    certificationsHeading,
    certifications,
  } = aboutData;

  return (
    <SectionWrapper id="about" wide hideHeading>
      {/* SECTION 1: About Me Header */}
      <header className="about__header">
        <span className="about__eyebrow">{eyebrow}</span>
        <h1 className="about__heading">{heading}</h1>
        <p className="about__subtitle">{subtitle}</p>
      </header>

      <div className="about__sections">
        {/* SECTION 2: Two-Column Profile Introduction */}
        <section className="about__profile" aria-label="Profile introduction">
          <div className="about__profile-info">
            <h2 className="about__name">{profile.name}</h2>
            <p className="about__intro">{profile.introduction}</p>

            <dl className="about__info-list">
              <div className="about__info-row">
                <dt className="about__info-label">Location</dt>
                <dd className="about__info-value">{profile.location}</dd>
              </div>
              <div className="about__info-row">
                <dt className="about__info-label">Email</dt>
                <dd className="about__info-value">
                  <a href={`mailto:${profile.email}`} className="about__info-link">
                    {profile.email}
                  </a>
                </dd>
              </div>
              <div className="about__info-row">
                <dt className="about__info-label">LinkedIn</dt>
                <dd className="about__info-value">
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="about__info-link"
                  >
                    {profile.linkedin}
                  </a>
                </dd>
              </div>
              <div className="about__info-row">
                <dt className="about__info-label">GitHub</dt>
                <dd className="about__info-value">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="about__info-link"
                  >
                    {profile.github}
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div className="about__photo-wrap">
            <div className="about__photo-circle">
              <img src={photoUrl} alt={profile.name} className="about__photo" />
            </div>
          </div>
        </section>

        {/* SECTION 3: Wide Work Experience Card */}
        <section className="about__section" aria-labelledby="about-experience-heading">
          <h2 id="about-experience-heading" className="about__section-title">
            {experienceHeading}
          </h2>

          <article className="about__exp-card">
            <div className="about__exp-header">
              <div>
                <h3 className="about__exp-role">{experience.role}</h3>
                <p className="about__exp-project">
                  {experience.project} &middot; Platform: {experience.platform}
                </p>
              </div>

              <div className="about__exp-meta">
                <span className="about__exp-duration">{experience.duration}</span>
                <span className="about__exp-type">{experience.type}</span>
              </div>
            </div>

            <ul className="about__exp-points">
              {experience.responsibilities.map((item) => (
                <li key={item} className="about__exp-point">
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </section>

        {/* SECTION 4: Two-Column Education Cards */}
        <section className="about__section" aria-labelledby="about-education-heading">
          <h2 id="about-education-heading" className="about__section-title">
            {educationHeading}
          </h2>

          <div className="about__edu-grid">
            {educationCards.map((item) => (
              <article key={item.id} className="about__edu-card">
                <span className="about__edu-level">{item.level}</span>
                <h3 className="about__edu-school">{item.institution}</h3>
                {item.degree && <p className="about__edu-degree">{item.degree}</p>}
                <p className="about__edu-duration">{item.duration}</p>

                <div className="about__edu-meta">
                  <span className="about__edu-score">{item.score}</span>
                  {item.status && <span className="about__edu-status">{item.status}</span>}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SECTION 5: Vertical List of Horizontal Certification Rows */}
        <section className="about__section" aria-labelledby="about-certifications-heading">
          <h2 id="about-certifications-heading" className="about__section-title">
            {certificationsHeading}
          </h2>

          <ul className="about__cert-list">
            {certifications.map((cert) => (
              <li key={cert.id} className="about__cert-row">
                <span className="about__cert-title">{cert.title}</span>
                <span className="about__cert-issuer">{cert.issuer}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </SectionWrapper>
  );
}

export default About;
