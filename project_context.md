# Project Context: Roovanta Consulting

## Overview
This is a modern, high-performance React web application for a consulting firm ("Roovanta Consulting"). It is built using Vite as the bundler and React 19. The project heavily emphasizes animations, 3D elements, and smooth scrolling for a premium user experience.

## Tech Stack & Core Libraries
- **Framework & Build Tool:** React 19, Vite
- **Styling:** Tailwind CSS, PostCSS, Emotion (for MUI), clsx, tailwind-merge
- **UI Components:** Material-UI (MUI) components & icons, Aceternity UI
- **Animations & Effects:** Framer Motion, GSAP, Split-Type
- **3D Graphics:** Three.js, React Three Fiber (@react-three/fiber), React Three Drei (@react-three/drei)
- **Scrolling & Interactions:** Lenis (@studio-freight/lenis), Swiper

## Directory Structure
The project follows a standard React/Vite structure:

```
roovanta-consulting/
├── public/                 # Static assets
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── effects/        # Animation and 3D effect components
│   │   └── layout/         # Layout components (Header, Footer, etc.)
│   ├── hooks/              # Custom React hooks
│   ├── sections/           # Main page sections
│   │   ├── Hero.jsx        # Landing hero section
│   │   ├── About.jsx       # About us section
│   │   ├── Services.jsx    # Services offered
│   │   ├── Projects.jsx    # Portfolio / past projects
│   │   └── Contact.jsx     # Contact form and details
│   ├── styles/             # Global or specific styling files
│   ├── App.jsx             # Main application component
│   ├── main.jsx            # Entry point
│   ├── index.css           # Global Tailwind CSS imports
│   └── theme.js            # Global theme configurations (MUI/Tailwind)
├── package.json            # Dependencies and scripts
├── tailwind.config.js      # Tailwind configuration
├── vite.config.js          # Vite configuration
└── eslint.config.js        # ESLint configuration
```

## Available Scripts (from package.json)
- `npm run dev`: Starts the Vite development server
- `npm run build`: Builds the app for production
- `npm run build:analyze`: Builds and analyzes the bundle size
- `npm run lint`: Runs ESLint
- `npm run preview`: Previews the production build locally

## Dependencies List
**Dependencies:**
- `@emotion/react`: ^11.14.0
- `@emotion/styled`: ^11.14.1
- `@mui/icons-material`: ^9.0.0
- `@mui/material`: ^9.0.0
- `@react-three/drei`: ^10.7.7
- `@react-three/fiber`: ^9.6.0
- `@studio-freight/lenis`: ^1.0.42
- `aceternity-ui`: ^0.2.2
- `clsx`: ^2.1.1
- `framer-motion`: ^12.38.0
- `gsap`: ^3.14.2
- `react`: ^19.2.4
- `react-dom`: ^19.2.4
- `split-type`: ^0.3.4
- `swiper`: ^12.1.3
- `tailwind-merge`: ^3.5.0
- `three`: ^0.183.2

**Dev Dependencies:**
- `@eslint/js`: ^9.39.4
- `@types/react`: ^19.2.14
- `@types/react-dom`: ^19.2.3
- `@types/three`: ^0.183.1
- `@vitejs/plugin-react`: ^6.0.1
- `autoprefixer`: ^10.4.27
- `eslint`: ^9.39.4
- `eslint-plugin-react-hooks`: ^7.0.1
- `eslint-plugin-react-refresh`: ^0.5.2
- `globals`: ^17.4.0
- `postcss`: ^8.5.9
- `tailwindcss`: ^3.4.19
- `vite`: ^8.0.4
