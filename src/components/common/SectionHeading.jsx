import './SectionHeading.css';

// Reusable heading component used at the top of each portfolio section
function SectionHeading({ title, subtitle }) {
  return (
    <div className="section-heading">
      <h2 className="section-heading__title">
        <span className="gradient-text">{title}</span>
      </h2>
      {subtitle && <p className="section-heading__subtitle">{subtitle}</p>}
      <div className="section-heading__line" />
    </div>
  );
}

export default SectionHeading;
