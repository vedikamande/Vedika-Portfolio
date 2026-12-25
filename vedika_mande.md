# Vedika Mande — Portfolio Technical Documentation

## Overview of Changes (Editorial Minimalist Polish)

Refined the entire multi-page React portfolio (`vedika-portfolio`) so every page looks calm, intentional, and authentically human-crafted while preserving all personal data, photograph (`/passport_image.jpeg`), resume PDF (`/resume.pdf`), and multi-page routes:
- **Removed unnecessary boxes, pill wrappers, and decorative clutter**: Replaced card containers and uppercase pill badges across `About`, `Skills`, `Education`, `Projects`, `Experience`, `Resume`, and `Contact` with open black (`#000000`) typography, quiet `1px` hairlines (`rgba(255, 255, 255, 0.14)`), subtle blue accents (`#60a5fa`, `#93c5fd`), and `tabular-nums` alignment.
- **Redesigned About Page (`/about`)**: Structured into five sections: (1) centered `"GET TO KNOW ME"` header (`"About Me"`, `"Aspiring Full Stack Developer"`), (2) two-column Profile introduction (personal details + clickable Email/LinkedIn/GitHub on left, `260px` circular `/passport_image.jpeg` on right), (3) wide `Work Experience` card (`Placement Consultancy Website`, `Wix`, `January 2025 – April 2025`, `Academic / Team Project`), (4) two-column `Education` cards (`Master's Degree`, `Bachelor's Degree`, `12th HSC`, `10th SSC`), and (5) vertical list of full-width horizontal `Certifications` rows without fake links (6 certifications). Other pages (`Home`, `Skills`, `Education`, `Projects`, `Experience`, `Resume`, `Contact`) remain untouched.
- **Simplified Home & Skills**: Updated `Home` (`/`) to display `"Hello, I'm Vedika Mande."`, `"Aspiring Full Stack Developer"`, `"MCA student from Pune, Maharashtra, India."`, and 7 route buttons (`About`, `Skills`, `Education`, `Projects`, `Experience`, `Resume`, `Contact`). Streamlined `Skills` (`/skills`) to 6 fresher-focused categories (`Frontend`, `Backend`, `Programming`, `Database`, `Cloud`, `Tools`) and concise `Experience` responsibilities.
- **Updated Project README (`README.md`)**: Replaced the default Vite template README with standard portfolio documentation covering Live Demo placeholder, Features, Pages & Routes table (`/` through `/contact`), Projects Highlighted, Tech Stack, Project Structure, Getting Started, Available Scripts, Deployment, and Author & Contact links.

---

## Architecture & Multi-Page Routing

```mermaid
flowchart TD
  Main["src/main.jsx (BrowserRouter)"] --> App["src/App.jsx"]
  App --> ScrollToTop["ScrollToTop (useLocation)"]
  App --> Routes["Routes"]
  App --> Footer["footer.footer"]

  Routes -->|"/"| Home["Home"]
  Routes -->|"/projects"| Projects["Projects"]
  Routes -->|"/about"| About["About"]
  Routes -->|"/skills"| Skills["Skills"]
  Routes -->|"/education"| Education["Education"]
  Routes -->|"/experience"| Experience["Experience"]
  Routes -->|"/contact"| Contact["Contact"]
  Routes -->|"/resume"| Resume["Resume"]
  Routes -->|"*"| Redirect["Navigate to /"]

  Home --> SocialLinks["SocialLinks (common)"]
  About --> SectionWrapper["SectionWrapper (common)"]
  Skills --> SectionWrapper
  Education --> SectionWrapper
  Projects --> SectionWrapper
  Experience --> SectionWrapper
  Resume --> SectionWrapper
  Contact --> SectionWrapper

  SectionWrapper --> SectionHeading["SectionHeading (common)"]
  SectionWrapper --> HomeLink["Top Link to=/ (Home Button)"]
```

---

## Navigation & User Flow

```mermaid
flowchart LR
  Home["Home Page (/)"] -->|"Click Route Button"| InnerPage["Dedicated Page (/projects, /about, /skills, /education, /experience, /contact, /resume)"]
  ResumePage["Resume Page (/resume)"] -->|"View Resume"| ResumeTab["Open /resume.pdf in new tab"]
  ResumePage -->|"Download Resume"| ResumeDownload["Download Vedika_Mande_Resume.pdf"]
  InnerPage -->|"Click Top Home Button"| Home
```

1. **Global Styles (`src/index.css`, `src/styles/variables.css`, `src/styles/animations.css`)**:
   - Pure `#000000` background, `#ffffff` primary text, `#a3a3a3` secondary text, `#737373` muted text, `#60a5fa`/`#93c5fd` subtle blue accents, and `rgba(255, 255, 255, 0.14)` hairlines.
   - `.outline-btn` provides clean rounded pill buttons with smooth invert hover feedback and keyboard `:focus-visible` outlines.
   - `.page-enter` runs `@keyframes fadeIn` (`0.3s ease`), respecting `prefers-reduced-motion: reduce`.

2. **Reusable Components (`src/components/common/`)**:
   - `SectionHeading`: Left-aligned heading and optional muted subtitle with bottom hairline divider.
   - `SectionWrapper`: Wraps inner pages with `.section.page-enter`, `.container`, top `<Link to="/">Home</Link>`, and `SectionHeading`.
   - `SocialLinks`: Reusable clickable monochrome `GitHub` and `LinkedIn` links (used on `Home`).

---

## Data Schema (`src/data/portfolioData.js`)

Static frontend configuration (no backend, database, or AI features):

| Export | Type | Fields | Purpose |
| :--- | :--- | :--- | :--- |
| `portfolioInfo` | `Object` | `name`, `headline`, `role`, `shortIntro`, `location`, `resumeUrl`, `socialLinks: { github, linkedin }` | Hero text, location, resume path, and GitHub/LinkedIn URLs (`vedikamande` & `vedikamande14`) |
| `homeButtons` | `Array<Object>` | `id: string`, `label: string`, `to: string` | Ordered route buttons (`About`..`Contact`) used by `Home` and `Navbar` |
| `aboutData` | `Object` | `eyebrow`, `heading`, `subtitle`, `photoUrl`, `profile`, `experienceHeading`, `experience`, `educationHeading`, `educationCards`, `certificationsHeading`, `certifications` | `/about` header, profile info + links, Work Experience wide card, 2-col Education cards, and 6 horizontal Certification rows |
| `skillsData` | `Object` | `heading`, `subtitle`, `categories: Array<{ title, items: Array<{ id, name }> }>` | 6 fresher skill categories (`Frontend`, `Backend`, `Programming`, `Database`, `Cloud`, `Tools`) |
| `educationRecords` | `Array<Object>` | `id, degree, institution, stream, duration, status, score` | Single source of truth for MCA, BCS, HSC (PCMB), and SSC records |
| `educationData` | `Object` | `heading`, `subtitle`, `items` | Uses `educationRecords` for `/education` vertical timeline |
| `projectsData` | `Object` | `heading`, `subtitle`, `items: Array<{ id, name, title, description, tech }>` | LifeSync, TaskFlow, ExpenseEase, and Student Registration Portal (Group Project) entries |
| `experienceData` | `Object` | `heading`, `subtitle`, `items: Array<{ id, project, duration, role, platform, experienceType, description, responsibilities }>` | Academic / team project experience (`Placement Consultancy Website`, Jan–Apr 2025) |
| `resumeData` | `Object` | `heading`, `subtitle`, `fileUrl`, `downloadName` | `/resume` page copy, `/resume.pdf` path, and `Vedika_Mande_Resume.pdf` download name |
| `contactData` | `Object` | `heading`, `message`, `email` | `"Let's Connect"` copy and `vedikamande14@gmail.com` |

### Component Props Contract

| Component | Prop | Type | Required | Description |
| :--- | :--- | :--- | :--- | :--- |
| `SectionHeading` | `title` | `string` | Yes | Left-aligned section heading |
| `SectionHeading` | `subtitle` | `string` | No | Optional muted subtitle |
| `SectionWrapper` | `id` | `string` | Yes | Section DOM ID |
| `SectionWrapper` | `title` | `string` | Yes | Passed to `SectionHeading` |
| `SectionWrapper` | `subtitle` | `string` | No | Passed to `SectionHeading` |
| `SectionWrapper` | `wide` | `boolean` | No | Expands container to `920px` when `true` (default `false`) |
| `SectionWrapper` | `hideHeading` | `boolean` | No | Hides default `SectionHeading` when a page renders a custom centered header |
| `SectionWrapper` | `showHomeButton` | `boolean` | No | Renders top `<Link to="/">Home</Link>` (default `true`) |
| `SectionWrapper` | `children` | `ReactNode` | Yes | Page body content |
