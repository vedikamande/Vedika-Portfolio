import { Link } from 'react-router-dom';
import SectionHeading from './SectionHeading';
import './SectionWrapper.css';

// Reusable page wrapper providing consistent spacing, fade-in, heading, and Home button
function SectionWrapper({
  id,
  eyebrow,
  title,
  subtitle,
  wide = false,
  showHomeButton = true,
  children,
}) {
  return (
    <section id={id} className="section page-enter">
      <div className={`container ${wide ? 'container--wide' : ''}`.trim()}>
        {eyebrow && <p className="section-wrapper__eyebrow">{eyebrow}</p>}
        <SectionHeading title={title} subtitle={subtitle} />
        {children}
        {showHomeButton && (
          <div className="section-wrapper__back">
            <Link to="/" className="outline-btn outline-btn--sm">
              Home
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

export default SectionWrapper;
