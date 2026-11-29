import { Link } from 'react-router-dom';
import SectionHeading from './SectionHeading';
import './SectionWrapper.css';

// Reusable wrapper for inner pages with top Home link, heading, and subtle fade-in
function SectionWrapper({
  id,
  title,
  subtitle,
  wide = false,
  hideHeading = false,
  showHomeButton = true,
  children,
}) {
  return (
    <section id={id} className="section page-enter">
      <div className={`container ${wide ? 'container--wide' : ''}`.trim()}>
        {showHomeButton && (
          <div className="section-wrapper__top">
            <Link to="/" className="outline-btn outline-btn--sm">
              Home
            </Link>
          </div>
        )}
        {!hideHeading && <SectionHeading title={title} subtitle={subtitle} />}
        {children}
      </div>
    </section>
  );
}

export default SectionWrapper;
