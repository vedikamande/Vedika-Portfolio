import './SectionHeading.css';

// Clean, centered heading used at the top of each section
function SectionHeading({ title, subtitle }) {
  return (
    <div className="section-heading">
      <h2 className="section-heading__title">{title}</h2>
      {subtitle && <p className="section-heading__subtitle">{subtitle}</p>}
    </div>
  );
}

export default SectionHeading;
