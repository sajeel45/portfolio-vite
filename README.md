# Muhammad Sajeel — Portfolio

A one-page personal portfolio website for Muhammad Sajeel, MERN Stack Developer. Built with React and Vite, it presents the following sections:

- **Hero** — introduction and a downloadable resume
- **Education**
- **Skills**
- **Experience**
- **Projects** — screenshots of past work
- **Contact** — a contact form that sends messages through EmailJS

The site also includes a light/dark theme toggle (dark by default; the choice is saved in the browser).

## Tech stack

- [Vite](https://vitejs.dev/) — dev server and build tool (with `@vitejs/plugin-react`)
- [React](https://react.dev/) 19 and React DOM
- [Bootstrap](https://getbootstrap.com/) 5
- [Sass](https://sass-lang.com/) for styles (SCSS)
- [Font Awesome Free](https://fontawesome.com/) and [React Icons](https://react-icons.github.io/react-icons/) for icons
- [EmailJS](https://www.emailjs.com/) (`emailjs-com`) for the contact form

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) (version 18 or newer) and npm

### Install

```bash
npm install
```

### Run the dev server

```bash
npm run dev
```

Then open the local address Vite prints (by default http://localhost:5173).

### Build for production

```bash
npm run build
```

The production files are written to the `dist/` folder.

### Preview the production build

```bash
npm run preview
```

This serves the contents of `dist/` locally (by default http://localhost:4173). Run `npm run build` first.

## Folder structure

```
portfolio-vite/
├── index.html              # HTML entry point (page title, fonts, root element)
├── vite.config.js          # Vite config (React plugin, global SCSS variables)
├── package.json            # Dependencies and npm scripts
├── public/                 # Static files served as-is
│   ├── favicon.ico
│   └── Muhammad-Sajeel-Resume.pdf
└── src/
    ├── main.jsx            # App entry point (mounts React)
    ├── App.jsx             # Page layout: puts all sections together
    ├── components/         # One component (.jsx) and stylesheet (.scss) per section
    │   ├── Header          # Navigation bar and theme toggle
    │   ├── Hero
    │   ├── Education
    │   ├── Skills
    │   ├── Experience
    │   ├── Projects
    │   └── Contact
    ├── contexts/
    │   └── ThemeContext.jsx  # Light/dark theme state
    └── assets/
        ├── logo.png
        ├── images/         # Project screenshots
        └── scss/           # Global styles and shared variables
```
