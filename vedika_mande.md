# Vedika Mande — Portfolio Technical Documentation

## Overview of Changes (Multi-Page React Router Portfolio)

Converted **Vedika Mande's** minimalist black-and-white portfolio from a single-page anchor-scrolling site into a **multi-page React application** using `react-router-dom` (`^7.18.7`):
- Configured dedicated URL routes in `src/App.jsx` wrapped by `BrowserRouter` in `src/main.jsx`.
- Preserved the centered `#000000` / `#ffffff` minimalist Homepage (`/`), replacing anchor links with React Router `<Link>` buttons and opening `/resume.pdf` in a new browser tab (`target="_blank" rel="noopener noreferrer"`, no `download` attribute).
- Updated `SectionWrapper` so every inner page fades in smoothly (`.page-enter`) and includes a `<Link to="/">Home</Link>` return button.
- Redesigned `About` (`/about`) to contain three sections on one dedicated route (`About Me` intro + details, `Education` vertical timeline covering MCA, BCS, HSC, and SSC with CGPAs/percentages, and `Certifications` 2-column grid for MKCL KLiC Java, HackerRank SQL, Infosys Springboard Python, and Great Learning OOP) using black/white minimalism with subtle blue (`#3b82f6` / `#60a5fa`) accents.
- Updated `Skills` (`/skills`, heading `"My Technical Skills"`) with five hairline-separated categories (`Frontend Development`, `Backend Development`, `Database`, `Cloud & DevOps`, `Development Tools`) and subtle tag hover/entrance animations.
- Updated `Education` (`/education`, heading `"My Education"`) with clean black-and-white cards for MCA (Vishwakarma University, `2025–2027`, `Currently Pursuing`) and BCS (MGM University, `2022–2025`, `Completed`) with subtle fade-in/slide-up and hover transitions.
- Updated `Experience` (`/experience`, heading `"My Experience"`) with a clean black-and-white card for `Infinity Tech Resources` (`Internship`) and exact user-supplied description, without inventing dates, technologies, or achievements.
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
| `aboutData` | `Object` | `heading`, `subtitle`, `sectionLabel`, `description`, `details`, `educationHeading`, `educationTimeline`, `certificationsHeading`, `certifications` | Combined About Me intro, 4-entry Education timeline, and 4 Certifications on `/about` |
| `skillsData` | `Object` | `heading`, `categories: Array<{ title, items: Array<string> }>` | Categorized technical skills without proficiency bars |
| `educationData` | `Object` | `heading`, `items: Array<{ id, degree, university, duration, status }>` | Academic history (MCA and BCS) without invented marks or certificates |
| `projectsData` | `Object` | `heading`, `subtitle`, `items: Array<{ id, name, title, description, tech }>` | LifeSync, TaskFlow, and ExpenseEase cards (name, description, technologies) |
| `experienceData` | `Object` | `heading`, `items: Array<{ id, company, position, description }>` | Infinity Tech Resources internship entry without invented dates or technologies |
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
