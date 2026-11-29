import SectionWrapper from '../common/SectionWrapper';
import { resumeData } from '../../data/portfolioData';
import './Resume.css';

// Dedicated Resume page at /resume
function Resume() {
  return (
    <SectionWrapper id="resume" title={resumeData.heading} subtitle={resumeData.subtitle}>
      <div className="resume__body">
        <p className="resume__filename">{resumeData.downloadName}</p>
        <p className="resume__note">
          View my resume directly in your browser or download a PDF copy to your device.
        </p>

        <div className="resume__actions">
          <a
            href={resumeData.fileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="resume__btn resume__btn--primary"
          >
            View Resume
          </a>

          <a
            href={resumeData.fileUrl}
            download={resumeData.downloadName}
            className="outline-btn resume__btn"
          >
            Download Resume
          </a>
        </div>
      </div>
    </SectionWrapper>
  );
}

export default Resume;
