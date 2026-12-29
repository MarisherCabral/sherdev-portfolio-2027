# Sher!Dev — Creative Developer Portfolio

\<p align="center">
&#x20; \<strong>Code meets creativity.\</strong>
&#x20; \<br />
&#x20; Designing with purpose. Developing with passion.
\</p>

\<p align="center">
&#x20; A creative and interactive developer portfolio built to showcase projects, technical skills, professional experience, and the intersection of design and development.
\</p>

\<p align="center">
&#x20; \<a href="[https://github.com/MarisherCabral/sherdev-portfolio-2027](https://github.com/MarisherCabral/sherdev-portfolio-2027)">GitHub Repository\</a>
&#x20; ·
&#x20; \<a href="[https://github.com/MarisherCabral](https://github.com/MarisherCabral)">GitHub Profile\</a>
&#x20; ·
&#x20; \<a href="[https://linkedin.com/in/marisher-cabral](https://linkedin.com/in/marisher-cabral)">LinkedIn\</a>
\</p>

---

## About the Project

**Sher!Dev** is my personal developer portfolio, created to present my work, development journey, technical capabilities, and creative experiments in one place.

More than a traditional portfolio, it explores how interactive experiences, thoughtful design, and modern web technologies can come together to create a distinctive digital identity.

The project focuses on:

- Creative visual storytelling.
- Interactive 3D experiences.
- Responsive and accessible interfaces.
- Purposeful motion and animation.
- Reusable and maintainable components.
- Performance-conscious development.

## Features

### Visual Experience

- Custom Sher!Dev visual identity.
- Responsive hero section with custom imagery.
- Distinctive typography and visual treatments.
- Custom color system and reusable design tokens.
- Responsive layouts for different screen sizes.

### 3D Experiences

- Custom 3D Sher!Dev logo.
- Spinning 3D logo in the navigation.
- Travelling 3D logo animation connecting the Hero and About sections.
- Custom lighting, materials, reflections, and model settings.
- Configurable 3D animation behavior.

### Animation & Interaction

- GSAP-powered animations.
- Scroll-triggered visual effects.
- Smooth scrolling with Lenis.
- Anime.js for additional animation possibilities.
- Reduced-motion support.
- Configurable rendering quality for different devices.

### Development Structure

- Component-based architecture.
- Centralized content files.
- Reusable UI components.
- Shared animation and performance configurations.
- Centralized design tokens.

## Tech Stack

| Technology   | Purpose                                   |
| ------------ | ----------------------------------------- |
| Next.js      | React framework and application structure |
| React        | Component-based user interface            |
| JavaScript   | Application logic                         |
| Tailwind CSS | Styling and responsive layouts            |
| Three.js     | 3D graphics and experiences               |
| GSAP         | Animation and scroll interactions         |
| Lenis        | Smooth scrolling                          |
| Anime.js     | Animation utilities                       |
| ESLint       | Code quality and linting                  |

## Getting Started

### Prerequisites

Before running the project, make sure you have:

- [Node.js](https://nodejs.org/) installed.
- npm installed (included with Node.js).
- [Git](https://git-scm.com/) installed.
- [Visual Studio Code](https://code.visualstudio.com/) or another code editor.

Check your installations:

```bash
node -v
npm -v
git --version
```

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/MarisherCabral/sherdev-portfolio-2027.git
```

**2. Navigate to the project directory**

```bash
cd sherdev-portfolio-2027
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open the application**

Visit:

```text
http://localhost:3000
```

### Available Commands

**Start the development server**

```bash
npm run dev
```

**Build the application**

```bash
npm run build
```

**Start the production server**

```bash
npm run start
```

**Run ESLint**

```bash
npm run lint
```

**Prepare the hero image**

```bash
npm run hero-image
```

## Project Structure

```text
sher_dev/
│
├── public/
│   ├── images/
│   └── logo/
│
├── scripts/
│   └── prepare-hero-image.mjs
│
├── src/
│   ├── app/
│   │   ├── page.js
│   │   ├── layout.js
│   │   ├── globals.css
│   │   └── icon.svg
│   │
│   ├── components/
│   │   ├── layout/
│   │   ├── sections/
│   │   ├── three/
│   │   └── ui/
│   │
│   ├── config/
│   │   ├── animation.js
│   │   └── performance.js
│   │
│   ├── content/
│   ├── hooks/
│   └── lib/
│
├── .gitignore
├── eslint.config.mjs
├── jsconfig.json
├── next.config.mjs
├── package.json
└── README.md
```

## Architecture & Customization Guide

The project uses a modular structure to keep content, visual components, animations, and configuration separate.

### 1. Application Pages

| File                  | Responsibility                                       |
| --------------------- | ---------------------------------------------------- |
| `src/app/page.js`     | Main homepage and section composition                |
| `src/app/layout.js`   | Root layout, fonts, and page metadata                |
| `src/app/globals.css` | Global styles, typography, colors, and design tokens |
| `src/app/icon.svg`    | Browser tab icon                                     |

### 2. Components

Components are organized by their purpose.

| Directory                  | Responsibility                         |
| -------------------------- | -------------------------------------- |
| `src/components/layout/`   | Navigation and shared layout elements  |
| `src/components/sections/` | Main portfolio sections                |
| `src/components/three/`    | Three.js scenes and 3D logo components |
| `src/components/ui/`       | Reusable interface elements            |

### 3. Content Management

Edit website content without searching through the entire component structure.

| File                        | Content                       |
| --------------------------- | ----------------------------- |
| `src/content/hero.js`       | Hero section text             |
| `src/content/about.js`      | About section content         |
| `src/content/navigation.js` | Navigation links              |
| `src/content/site.js`       | Website title and description |

### 4. Design System

The global stylesheet contains the project's design tokens.

| Customization          | Location                              |
| ---------------------- | ------------------------------------- |
| Brand colors           | `src/app/globals.css`                 |
| Heading and body fonts | `src/app/layout.js` and `globals.css` |
| Typography sizes       | `globals.css`                         |
| Spacing                | `globals.css`                         |
| Button radius          | `globals.css`                         |
| Content width          | `globals.css`                         |
| Hero gradient          | `globals.css`                         |
| Hero image positioning | `globals.css`                         |

### 5. Typography

The current typography configuration uses:

- **Headings:** Helvetica.
- **Body:** Source Sans 3.

Font assignments are controlled through CSS variables:

```css
--font-heading
--font-body
```

To change the typography, load the desired font in `src/app/layout.js` and update the corresponding variables in `src/app/globals.css`.

### 6. Reusable Styling

The project includes custom utility classes for consistent styling.

**Typography**

- `type-h1`
- `type-h2`
- `type-h3`
- `type-body`
- `type-label`
- `type-hero`
- `type-hero-tagline`

**Colors**

- `bg-primary`
- `bg-secondary`
- `bg-night`
- `text-ink`
- `text-secondary`

**Spacing and Layout**

- `px-gutter`
- `py-section`
- `h-nav`
- `max-w-content`
- `rounded-button`

These classes are based on the design tokens defined in `globals.css`.

## 3D Logo System

The Sher!Dev logo is a central part of the portfolio's visual identity.

It uses a custom SVG mark as the foundation for its 3D representation.

### Main Components

| File                                           | Responsibility                      |
| ---------------------------------------------- | ----------------------------------- |
| `public/logo/sherdev-mark.svg`                 | Source logo shape                   |
| `src/components/three/Logo3D.jsx`              | 3D logo model and material settings |
| `src/components/three/LogoLights.jsx`          | Lighting configuration              |
| `src/components/three/NavLogoScene.jsx`        | Spinning navigation logo            |
| `src/components/three/TravellingLogoScene.jsx` | Main travelling 3D logo scene       |
| `src/hooks/useLogoScrollJourney.js`            | Scroll-based logo movement          |

### Logo Configuration

The main 3D settings are managed in:

`src/config/animation.js`

Look for:

- `LOGO_MODEL` — model thickness, geometry, and rounded edges.
- `NAV_LOGO` — navigation logo size and rotation speed.
- `LOGO_JOURNEY` — movement, rotation, floating, and transition settings.

Logo colors are controlled through CSS variables in `globals.css`.

## Animation Configuration

Animation settings are centralized to make adjustments easier.

| Configuration          | Purpose                            |
| ---------------------- | ---------------------------------- |
| `HERO_INTRO`           | Hero text entrance animation       |
| `HERO_WORDMARK_SCROLL` | Hero wordmark scroll scaling       |
| `SMOOTH_SCROLL`        | Lenis scrolling settings           |
| `LOGO_MODEL`           | 3D logo model settings             |
| `NAV_LOGO`             | Navigation logo animation          |
| `LOGO_JOURNEY`         | Travelling logo animation          |
| `RENDER_QUALITY`       | Rendering and performance settings |

Additional animation logic is located in:

```text
src/hooks/
src/lib/gsap.js
```

The project also includes a reduced-motion hook to help respect visitors' motion preferences.

## Responsive Design

The layout follows a mobile-first styling approach.

- **Mobile:** Default styles.
- **Tablet and laptop:** Responsive adjustments using Tailwind breakpoints.
- **Desktop:** Additional layout and hero image adjustments.

Important responsive settings are maintained in `src/app/globals.css` and the relevant component files.

## Adding a New Section

Follow the existing component architecture when extending the portfolio.

**1. Create the content file**

Add the section's text and data inside:

```text
src/content/
```

**2. Create the section component**

Add a component inside:

```text
src/components/sections/
```

Use the reusable `Section` component for consistent spacing and layout.

**3. Add it to the homepage**

Import and include the new section in:

```text
src/app/page.js
```

**4. Test the implementation**

Run the development server and check the section across different screen sizes.

## Performance & Development Notes

- Large dependencies and generated build files should not be committed.
- `node_modules/` and `.next/` are excluded through `.gitignore`.
- Use the centralized performance settings when adjusting 3D rendering.
- Use reduced-motion preferences when implementing animations.
- Keep 3D experiences optimized for mobile devices.
- Keep reusable components independent whenever practical.

**Additional package note:** `@react-three/drei` and `framer-motion` are installed but are not currently used in the documented implementation.

## Deployment

The intended deployment platform is [Vercel](https://vercel.com/).

Deployment workflow:

1. Sign in to Vercel.
2. Import the Sher!Dev GitHub repository.
3. Configure the project using the detected Next.js settings.
4. Deploy the application.
5. Push future changes to GitHub to trigger deployments when automatic deployment is configured.

## Author

**Marisher Cabral**

Aspiring Full-Stack Web Developer

I enjoy building functional digital solutions, exploring creative interfaces, and continuously improving my development skills.

- GitHub: [@MarisherCabral](https://github.com/MarisherCabral)
- LinkedIn: [marisher-cabral](https://linkedin.com/in/marisher-cabral)

---

\<p align="center">   \<strong>Sher!Dev\</strong>   \<br />   Code meets creativity.   \<br />   \<sub>Designed with purpose. Built with passion.\</sub> \</p>
   Code meets creativity.   \<br />   \<sub>Designed with purpose. Built with passion.\</sub> \</p>
