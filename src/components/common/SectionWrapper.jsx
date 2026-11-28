import SectionHeading from './SectionHeading';

// Reusable wrapper that gives every section consistent spacing, animation, and heading
function SectionWrapper({ id, title, subtitle, className = '', children }) {
  return (
    <section id={id} className={`section fade-in ${className}`.trim()}>
      <div className="container">
        <SectionHeading title={title} subtitle={subtitle} />
        {children}
      </div>
    </section>
  );
}

export default SectionWrapper;
