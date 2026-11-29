import SectionWrapper from '../common/SectionWrapper';
import { resumeData } from '../../data/portfolioData';
import './Resume.css';

// Dedicated Resume page at /resume with View (new tab) and Download buttons
function Resume() {
  return (
    <SectionWrapper id="resume" title={resumeData.heading} subtitle={resumeData.subtitle}>
      <div className="resume__card">
        <div className="resume__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="8" y1="13" x2="16" y2="13" />
            <line x1="8" y1="17" x2="13" y2="17" />
          </svg>
        </div>

        <p className="resume__filename">{resumeData.downloadName}</p>
        <p className="resume__note">
          Open the PDF in your browser or save a copy directly to your device.
        </p>

        <div className="resume__actions">
          {/* Opens /resume.pdf in a new browser tab using the built-in PDF viewer */}
          <a
            href={resumeData.fileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="resume__btn resume__btn--primary"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            <span>View Resume</span>
          </a>

          {/* Downloads the exact same PDF with filename Vedika_Mande_Resume.pdf */}
          <a
            href={resumeData.fileUrl}
            download={resumeData.downloadName}
            className="outline-btn resume__btn"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            <span>Download Resume</span>
          </a>
        </div>
      </div>
    </SectionWrapper>
  );
}

export default Resume;
