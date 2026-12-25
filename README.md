# Vedika Mande — Personal Portfolio Website

A clean, minimal, multi-page personal portfolio website built with **React** and **Vite**. Designed for a fresher and aspiring Full Stack Developer to present personal background, technical skills, academic qualifications, projects, experience, resume, and contact details clearly across desktop and mobile devices.

> **Live Demo:** _Add your deployed Vercel/Netlify URL here once deployed._

---

## Features

- **Multi-Page Navigation:** Dedicated routes for each section using React Router (`BrowserRouter`) with automatic scroll-to-top on page changes.
- **Minimal Dark Interface:** Simple black background (`#000000`), high-contrast white typography, and subtle blue accents.
- **Responsive Design:** Adapts cleanly across desktop, tablet, and mobile viewports.
- **Accessible Subtle Motion:** Lightweight CSS fade-in and hover transitions that respect `prefers-reduced-motion`.
- **Centralized Content:** All portfolio text, education records, skills, projects, and links are managed from [src/data/portfolioData.js](src/data/portfolioData.js).
- **Resume Support:** Direct browser preview and PDF download (`Vedika_Mande_Resume.pdf`) backed by `public/resume.pdf`.

---

## Pages & Routes

| Route | Page | Description |
| :--- | :--- | :--- |
| `/` | Home | Hero headline, role (`Aspiring Full Stack Developer`), short intro, social links, and navigation buttons |
| `/about` | About | Centered header, personal introduction with circular profile photo, Work Experience, Education cards, and Certifications |
| `/skills` | Skills | Categorized skills across Frontend, Backend, Programming, Database, Cloud, and Tools |
| `/education` | Education | Reverse-chronological academic qualifications (MCA, BCS, HSC, SSC) |
| `/projects` | Projects | Overview of **LifeSync**, **TaskFlow**, **ExpenseEase**, and **Student Registration Portal** with technologies used |
| `/experience` | Experience | Academic / Team Project details for the Placement Consultancy Website (Wix) |
| `/resume` | Resume | View Resume in a new tab or download the PDF directly |
| `/contact` | Contact | Clickable Email, GitHub, and LinkedIn profile links |

---

## Projects Highlighted

- **LifeSync** *(Personal Life Management Dashboard)* — React.js, JavaScript, CSS3
- **TaskFlow** *(Task Management Application)* — React.js, Python, Flask, SQLite, REST API
- **ExpenseEase** *(Personal Expense Tracker)* — Python, Flask, SQLite
- **Student Registration Portal** *(Group Project)* — Python, FastAPI, MongoDB, HTML, CSS, JavaScript, JWT

---

## Tech Stack

- **Library:** React (`react`, `react-dom`)
- **Routing:** React Router (`react-router-dom`)
- **Build Tool:** Vite (`@vitejs/plugin-react`)
- **Styling:** Vanilla CSS3 with CSS custom properties (`variables.css`, `animations.css`)
- **Linting:** Oxlint (`oxlint`)

---

## Project Structure

```text
Vedika-Portfolio/
├── public/
│   ├── favicon.svg
│   ├── passport_image.jpeg
│   ├── resume.pdf
│   └── images/
│       └── profile.jpg
├── src/
│   ├── components/
│   │   ├── About/
│   │   ├── Contact/
│   │   ├── Education/
│   │   ├── Experience/
│   │   ├── Home/
│   │   ├── Navbar/
│   │   ├── Projects/
│   │   ├── Resume/
│   │   ├── Skills/
│   │   └── common/          # SectionHeading, SectionWrapper, SocialLinks
│   ├── data/
│   │   └── portfolioData.js # Central content and links configuration
│   ├── styles/
│   │   ├── animations.css
│   │   └── variables.css
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

---

## Getting Started

### Prerequisites

- **Node.js** (LTS recommended) and **npm** installed on your machine.

### Installation & Local Development

1. Clone the repository:
   ```bash
   git clone https://github.com/vedikamande/Vedika-Portfolio.git
   cd Vedika-Portfolio
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open the local URL printed in your terminal (by default `http://localhost:5173`).

---

## Available Scripts

| Command | Purpose |
| :--- | :--- |
| `npm run dev` | Starts the Vite local development server with hot reload |
| `npm run build` | Creates an optimized production build inside `dist/` |
| `npm run preview` | Serves the `dist/` production build locally for testing |
| `npm run lint` | Runs Oxlint code checks |

---

## Deployment

This project is ready to deploy on static/SPA hosting platforms such as **Vercel** or **Netlify**:

- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`

---

## Author & Contact

**Vedika Mande**  
Pune, Maharashtra, India

- **Email:** [vedikamande14@gmail.com](mailto:vedikamande14@gmail.com)
- **GitHub:** [https://github.com/vedikamande](https://github.com/vedikamande)
- **LinkedIn:** [https://www.linkedin.com/in/vedikamande14](https://www.linkedin.com/in/vedikamande14)
