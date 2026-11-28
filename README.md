# saeed-portfolio

Personal developer portfolio for **M. Saeed Uz Zaman** — Software Engineer & Full Stack Developer.

## Overview
A modern web application featuring an interactive 3D hero section, project showcases, educational credentials, downloadable curriculum vitae, and a contact system with EmailJS integration.

## Technologies Used
- React 19
- Vite
- Tailwind CSS
- Three.js & React Three Fiber
- Framer Motion
- Lucide React
- EmailJS

## Project Structure
- `public/`: Static assets, images, and documents (`Saeed-CV.pdf`).
- `src/components/layout/`: Navbar, Footer.
- `src/components/sections/`: Hero, About, Skills, Projects, Education, Experience, CVSection, Contact.
- `src/components/three/`: 3D canvas and interactive floating core.
- `src/components/ui/`: Reusable cards, buttons, modals, and notifications.
- `src/constants/`: Configuration and content data.

## Setup & Running Locally

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

4. Preview production build:
```bash
npm run preview
```

## Adding Your CV
Place your PDF resume inside the `public/files/` directory with the name `Saeed-CV.pdf`. The application will automatically enable in-browser preview and download functionality.

## Contact & Profiles
- GitHub: https://github.com/raouzzaman678-lang
- LinkedIn: https://www.linkedin.com/in/m-saeed-uz-zaman-288722414/
- Email: raouzzaman678@gmail.com
