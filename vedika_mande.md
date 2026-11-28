# Vedika Mande — Portfolio Technical Documentation

## Overview of Changes (Initial Project Setup)

Initialized the frontend portfolio application for **Vedika Mande** using **React.js**, **Vite**, **JavaScript**, and **CSS3** (no TypeScript, no extra UI libraries). Established a clean, beginner-friendly folder structure, a dark theme with purple gradient CSS variables, smooth anchor scrolling, basic fade-in animations, responsive breakpoints, reusable wrapper/heading components, and starter placeholder components for all portfolio sections.

---

## Architecture & Component Hierarchy

```mermaid
flowchart TD
  Main["src/main.jsx"] --> App["src/App.jsx"]
  App --> Navbar["Navbar (src/components/Navbar/Navbar.jsx)"]
  App --> MainContent["main.main-content"]
  App --> Footer["footer.footer"]

  MainContent --> Home["Home"]
  MainContent --> About["About"]
  MainContent --> Skills["Skills"]
  MainContent --> Education["Education"]
  MainContent --> Projects["Projects"]
  MainContent --> Experience["Experience"]
  MainContent --> Contact["Contact"]

  About --> SectionWrapper["SectionWrapper (common)"]
  Skills --> SectionWrapper
  Education --> SectionWrapper
  Projects --> SectionWrapper
  Experience --> SectionWrapper
  Contact --> SectionWrapper

  SectionWrapper --> SectionHeading["SectionHeading (common)"]
  Navbar --> Data["src/data/portfolioData.js"]
  Home --> Data
  App --> Data
```

---

## Navigation & Responsive Layout Logic

```mermaid
flowchart LR
  User["User Click / Resize"] --> Viewport{"Viewport <= 768px?"}
  Viewport -- "No (Desktop / Tablet)" --> DesktopNav["Horizontal Nav Links"]
  Viewport -- "Yes (Mobile)" --> ToggleBtn["Menu Toggle Button (useState)"]
  ToggleBtn -->|"menuOpen = true"| MobileDrawer["Dropdown Nav Menu"]
  DesktopNav --> AnchorScroll["Anchor (#section) + scroll-behavior: smooth"]
  MobileDrawer -->|"Click Link -> setMenuOpen(false)"| AnchorScroll
```

1. **Global Theme & Layout (`src/index.css`, `src/styles/variables.css`, `src/styles/animations.css`)**:
   - CSS custom properties define dark backgrounds (`--bg-primary`, `--bg-secondary`, `--bg-card`), light/muted text (`--text-primary`, `--text-secondary`, `--text-muted`), and purple gradient accents (`--accent-gradient`, `--accent-primary`, `--accent-light`).
   - `html { scroll-behavior: smooth; }` enables smooth anchor navigation; `.section` uses `scroll-margin-top: 72px` so sticky navbar headers do not cover section titles.
   - `.fade-in` applies the `fadeInUp` keyframe animation, disabled automatically when `prefers-reduced-motion: reduce` is active.
   - Breakpoints at `1024px` (tablet) and `768px` (mobile) adjust container padding, section padding, typography, and mobile navbar drawer behavior.

2. **Reusable Components (`src/components/common/`)**:
   - `SectionHeading`: Renders a gradient title, optional subtitle, and purple gradient underline bar.
   - `SectionWrapper`: Wraps each section with consistent `<section id="...">`, `.container`, `.fade-in`, and `SectionHeading`.

3. **Section Starters**:
   - `Navbar`, `Home`, `About`, `Skills`, `Education`, `Projects`, `Experience`, and `Contact` are structured in isolated folders with dedicated `.jsx` and `.css` files, ready for section-by-section implementation.

---

## Data Schema (`src/data/portfolioData.js`)

No backend or database APIs are used at this stage; static frontend configuration lives in `src/data/portfolioData.js`:

| Export | Type | Fields | Purpose |
| :--- | :--- | :--- | :--- |
| `portfolioInfo` | `Object` | `name: string`, `role: string` | Owner display name and role |
| `navLinks` | `Array<Object>` | `id: string`, `label: string` | Anchor navigation targets (`#id`) and labels |

### Component Props Contract

| Component | Prop | Type | Required | Description |
| :--- | :--- | :--- | :--- | :--- |
| `SectionHeading` | `title` | `string` | Yes | Gradient-styled section title |
| `SectionHeading` | `subtitle` | `string` | No | Optional descriptive subtitle |
| `SectionWrapper` | `id` | `string` | Yes | HTML anchor ID for smooth scrolling |
| `SectionWrapper` | `title` | `string` | Yes | Passed to `SectionHeading` |
| `SectionWrapper` | `subtitle` | `string` | No | Passed to `SectionHeading` |
| `SectionWrapper` | `className` | `string` | No | Extra CSS classes for the section |
| `SectionWrapper` | `children` | `ReactNode` | Yes | Section body content |
