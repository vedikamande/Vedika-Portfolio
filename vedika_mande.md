# Vedika Mande — Portfolio Technical Documentation

## Overview of Changes (Multi-Page React Router Portfolio)

Converted **Vedika Mande's** minimalist black-and-white portfolio from a single-page anchor-scrolling site into a **multi-page React application** using `react-router-dom` (`^7.18.7`):
- Configured dedicated URL routes in `src/App.jsx` wrapped by `BrowserRouter` in `src/main.jsx`.
- Renamed the uploaded resume file (`public/Vedika_Resume.pdf`) to `public/resume.pdf` without modifying its contents, and created a dedicated `Resume` page (`/resume`, heading `"My Resume"`) with **View Resume** (`target="_blank" rel="noopener noreferrer"` opening `/resume.pdf` in a new tab) and **Download Resume** (`download="Vedika_Mande_Resume.pdf"`). Updated `Home` and `Navbar` Resume buttons to route to `/resume`.
- Updated `SectionWrapper` so every inner page fades in smoothly (`.page-enter`) and includes a `<Link to="/">Home</Link>` return button.
- Redesigned `About` (`/about`) with four aligned sections on one route: a two-column Profile card (left rounded rectangular photograph frame at `/images/profile.jpg` matching its original `1135:1280` proportions with `object-fit: cover` and fallback, right intro + role + education), a 2-column Personal Details grid (`Full Name`, `Location`, `Degree`, `University`, `Graduation`, `Career Interest`), the Education vertical timeline (`MCA`, `BCS`, `HSC`, `SSC`), and the 4-card Certifications grid. On mobile (`<= 768px`), the photograph displays above the introduction.
- Updated `Skills` (`/skills`, heading `"My Technical Skills"`) for an MCA student / fresher profile across 7 categories (`Frontend Development`, `Backend Development`, `Programming Languages`, `Database`, `Cloud Computing`, `Development Tools`, `Other Skills`), pairing each skill card with a brand-colored inline SVG logo from `src/components/Skills/skillIcons.jsx` and subtle hover animations (without percentage bars or fake proficiency ratings).
- Updated `Education` (`/education`, heading `"My Education"`) to a clean vertical timeline displaying all four qualifications in reverse chronological order (MCA, BCS, HSC Science PCMB, SSC) with highlighted degree names and scores (`CGPA: 9.2`, `CGPA: 8.13`, `Percentage: 76.33%`, `Percentage: 88.20%`), backed by a shared `educationRecords` array in `portfolioData.js` also used by `/about`.
- Updated `Experience` (`/experience`, heading `"My Experience"`) to a vertical timeline displaying project-based academic experience (`Placement Consultancy Website`, `January 2025 – April 2025`, `Website Development Team Member`, `Platform: Wix`, `Academic / Team Project`, description, and 4 key responsibilities & achievements) without inventing employment history.
- Updated `Contact` (`/contact`, heading `"Let's Connect"`) with three minimalist sections with inline icons: clickable `mailto:vedikamande14@gmail.com` Email, confirmed `GitHub` (`https://github.com/vedikamande` opening in a new tab with `noopener noreferrer`), and `LinkedIn` placeholder (until the real LinkedIn URL is added). Updated `SocialLinks.jsx` to only render links that have non-empty URLs.
- Simplified `Projects` (`/projects`) to a minimalist two-column desktop grid (`1fr` on mobile `<= 768px`) displaying only Project Name/Title, Description, and Technologies Used (small blue-accented rounded tags) for **LifeSync**, **TaskFlow** (`React.js`, `Python`, `Flask`, `SQLite`, `REST API`), and **ExpenseEase**, with Visit/Live Demo buttons and preview boxes removed.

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
  Contact --> SocialLinks

  About --> SectionWrapper["SectionWrapper (common)"]
  Skills --> SectionWrapper
  Education --> SectionWrapper
  Projects --> SectionWrapper
  Experience --> SectionWrapper
  Contact --> SectionWrapper

  SectionWrapper --> SectionHeading["SectionHeading (common)"]
  SectionWrapper --> HomeLink["Link to=/ (Home Button)"]
```

---

## Navigation & User Flow

```mermaid
flowchart LR
  Home["Home Page (/)"] -->|"Click <Link to=...>"| InnerPage["Dedicated Page (/projects, /about, /skills, /education, /experience, /contact)"]
  Home -->|"Click Resume"| ResumeTab["Open /resume.pdf in new tab"]
  Home -->|"Click GitHub / LinkedIn"| External["Open External Profile"]
  InnerPage -->|"Click Home (<Link to=/>)"| Home
```

1. **Global Styles (`src/index.css`, `src/styles/variables.css`, `src/styles/animations.css`)**:
   - Pure black `#000000` background, `#ffffff` primary text, `#a3a3a3` secondary text, `#737373` muted text, and `rgba(255, 255, 255, 0.2)` hairlines.
   - `.section` centers each standalone page vertically (`min-height: calc(100vh - 80px)`).
   - `.outline-btn` provides rounded pill outline buttons (`border-radius: 999px`) with invert + `scale(1.04)` hover feedback.
   - `.page-enter` runs `@keyframes fadeIn`, while `Home.css` uses `fadeIn` on the main heading and `slideUp` on the introduction, respecting `prefers-reduced-motion: reduce`.

2. **Reusable Components (`src/components/common/`)**:
   - `SectionHeading`: Centered white heading and optional muted subtitle.
   - `SectionWrapper`: Wraps inner pages with `.section.page-enter`, `.container`, `SectionHeading`, and `<Link to="/">Home</Link>`.
   - `SocialLinks`: Reusable clickable monochrome `GitHub` and `LinkedIn` links.

---

## Data Schema (`src/data/portfolioData.js`)

Static frontend configuration (no backend, database, or AI features):

| Export | Type | Fields | Purpose |
| :--- | :--- | :--- | :--- |
| `portfolioInfo` | `Object` | `name`, `greeting`, `headline`, `role`, `location`, `resumeUrl`, `socialLinks: { github, linkedin }` | Hero text, location, resume path, and social profile URLs |
| `homeButtonRows` | `Array<Array<Object>>` | `id: string`, `label: string`, `to: string` | Two grouped rows of Homepage route links |
| `homeButtons` | `Array<Object>` | `id: string`, `label: string`, `to: string` | Flattened route link list (used by `Navbar`) |
| `aboutData` | `Object` | `heading`, `subtitle`, `photoUrl`, `profile`, `personalDetailsHeading`, `details`, `educationHeading`, `educationTimeline`, `certificationsHeading`, `certifications` | Two-column `/about` profile, 6 personal details, 4-entry Education timeline, and 4 Certifications |
| `skillsData` | `Object` | `heading`, `subtitle`, `categories: Array<{ title, items: Array<{ id, name }> }>` | 7 beginner-level skill categories with icon identifiers |
| `educationRecords` | `Array<Object>` | `id, degree, institution, stream, duration, status, score` | Single source of truth for MCA, BCS, HSC (PCMB), and SSC records |
| `educationData` | `Object` | `heading`, `subtitle`, `items` | Uses `educationRecords` for `/education` vertical timeline |
| `projectsData` | `Object` | `heading`, `subtitle`, `items: Array<{ id, name, title, description, tech }>` | LifeSync, TaskFlow, and ExpenseEase cards (name, description, technologies) |
| `experienceData` | `Object` | `heading`, `subtitle`, `items: Array<{ id, project, duration, role, platform, experienceType, description, responsibilities }>` | Academic / team project experience (`Placement Consultancy Website`, Jan–Apr 2025) |
| `resumeData` | `Object` | `heading`, `subtitle`, `fileUrl`, `downloadName` | `/resume` page copy, `/resume.pdf` path, and `Vedika_Mande_Resume.pdf` download name |
| `contactData` | `Object` | `heading`, `message`, `email` | `"Let's Connect"` copy and `vedikamande14@gmail.com` |

### Component Props Contract

| Component | Prop | Type | Required | Description |
| :--- | :--- | :--- | :--- | :--- |
| `SectionHeading` | `title` | `string` | Yes | Centered section heading |
| `SectionHeading` | `subtitle` | `string` | No | Optional muted subtitle |
| `SectionWrapper` | `id` | `string` | Yes | Section DOM ID |
| `SectionWrapper` | `eyebrow` | `string` | No | Optional uppercase rounded showcase pill label |
| `SectionWrapper` | `title` | `string` | Yes | Passed to `SectionHeading` |
| `SectionWrapper` | `subtitle` | `string` | No | Passed to `SectionHeading` |
| `SectionWrapper` | `wide` | `boolean` | No | Expands container to `1040px` when `true` (default `false`) |
| `SectionWrapper` | `showHomeButton` | `boolean` | No | Renders `<Link to="/">Home</Link>` (default `true`) |
| `SectionWrapper` | `children` | `ReactNode` | Yes | Page body content |
