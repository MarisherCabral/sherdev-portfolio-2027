**SherDev Portfolio**

- Built with - Next.js, React, Tailwind CSS, three.js, GSAP, Lenis and anime.js.

**Words to Know**

- Terminal - the box where you type commands; in VS Code it opens at the bottom of the screen.
- Command - a line you type in the terminal, then press Enter to run it.
- Folder - same as a folder on your Desktop; the project is one big folder called sher_dev.
- localhost:3000 - the address where your site shows up on your own computer while you work on it.
- Package - a ready-made tool you download into the project, like Tailwind or GSAP.

**Before You Start (one time only)**

- Step 1: Install Node.js - go to nodejs.org, click the green LTS button, open the downloaded file, then keep clicking Next, then Install, then Finish. (only if wala kapang node js sa device na gamit mo teh)
- Step 2: Install Git - go to git-scm.com, download it and install it with all the default options; you only need it to put the site on GitHub.
- Step 3: Add one VS Code extension - open VS Code, click the four little squares icon on the left sidebar, then search for and install Tailwind CSS IntelliSense.
- Step 4: Turn off compact folders - still in Settings, search compact folders and untick Explorer: Compact Folders, so src and app show as two separate rows on the left.
- Step 5: Open a terminal - in VS Code click Terminal in the top menu, then New Terminal; a panel opens at the bottom.
- Step 6: Check Node works - type node -v and press Enter, then type npm -v and press Enter; both should show a number.
- Step 7 (optional if di nag install node ng maaus - if wala kapang node ah hahaha): If npm -v shows red text saying running scripts is disabled - type Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser, press Enter, type Y, press Enter, then try npm -v again.

**Getting Started (run this project)**

- Step 1: Copy the project - copy the sher_dev folder from the flash drive to your Desktop.
- Step 2: Open it in VS Code - click File at the top-left, then Open Folder, then pick sher_dev.
- Step 3: Open a terminal - click Terminal at the top, then New Terminal; it already starts inside sher_dev.
- Step 4: Download the packages - type npm install and press Enter, then wait until you can type again (first time only, needs internet).
- Step 5: Start the site - type npm run dev and press Enter.
- Step 6: See the site - hold Ctrl and click http://localhost:3000 in the terminal, or type it into your browser.
- Step 7: Stop the site - click inside the terminal and press Ctrl+C; if it asks Terminate batch job, type Y and press Enter.
- Check for mistakes - type npm run lint and press Enter.
- Build the final version - type npm run build and press Enter.

**How This Project Was Made From Zero (the yes and no answers)**

- Step 1: Go to the Desktop - in the terminal type cd Desktop and press Enter; the line should now end with Desktop.
- Step 2: Create the project - type npx create-next-app@latest sher_dev and press Enter; if it asks Ok to proceed, type y and press Enter.
- How to answer the questions - the up and down arrows move through a list, the left and right arrows switch between Yes and No, and Enter picks the highlighted answer.
- Use the recommended Next.js defaults? - No, customize settings (press the down arrow once, then Enter).
- TypeScript? - No (this project uses plain JavaScript).
- Which linter? - ESLint.
- React Compiler? - No.
- Tailwind CSS? - Yes; this installs and connects Tailwind for you, so you never install it by hand.
- src/ directory? - Yes.
- App Router? - Yes.
- Customize the import alias? - No.
- AGENTS.md? - No; it is only a notes file for AI coding tools and this project does not use it.
- Step 3: Wait for Success! Created sher_dev - ignore any red notice telling you to update npm.
- Step 4: Open the new project - type cd sher_dev and press Enter, then type code . and press Enter; a new VS Code window opens, use that one from now on.
- Step 5: Check it works - type npm run dev, open http://localhost:3000, you should see the Next.js starter page, then press Ctrl+C to stop.
- Step 6: Install the animation and 3D tools - type npm install gsap lenis animejs three @react-three/fiber @react-three/drei framer-motion and press Enter.
- Step 7: Check Tailwind is there - open src/app/globals.css; the very first line says @import "tailwindcss".
- Step 8: Make new folders the safe way - in the terminal type mkdir src\hooks and press Enter, then mkdir src\components and press Enter; they appear inside src, next to app.
- Step 9: Where pictures and videos go - put them in the public folder; in the code, leave out the word public (public/images/photo.png is written as /images/photo.png).
- Step 10: The use client rule - any file that uses scrolling, the mouse, animations or 3D needs the line 'use client' near the top.

**Deployment sa vercel and github**

- Step 1: Make a GitHub repo - on github.com click New repository, give it a name, leave README, .gitignore and license unticked, click Create repository, then copy the link it shows.
- Step 2: Upload the code - in the terminal type these one at a time, pressing Enter after each: git init then git add . then git commit -m "first version" then git branch -M main then git remote add origin (paste your link) then git push -u origin main.
- If it says Please tell me who you are - type git config --global user.name "Your Name" and press Enter, then git config --global user.email "you@email.com" and press Enter, then type the git commit line again.
- Step 3: If it says password authentication is not supported - install GitHub Desktop from desktop.github.com, sign in once, then type git push -u origin main again.
- Step 4: Put it live - on vercel.com click Add New, then Project, pick your repo, keep every setting the same and click Deploy; every new push updates the live site by itself.

**Folders**

- src/app - the home page, the layout and the global styles.
- src/components - every part of the page, one file each.
- src/content - all the text on the site.
- src/config - animation and performance settings.
- src/hooks - the animation logic.
- src/lib - small helper files.
- public - images and the logo file.
- scripts - the script that prepares the hero photo.

**every part sa baba neto naka lista na lahat sa mga gusto mo imodify for e.g., fonts, colors, animations, components, tailwind styling, etc. basta lahat andito na, just read the stuff here tas click mo ung search icon ng vs code sa left sidebar and just paste it there para dalhin ka sa file nayon if ayaw mo imano mano inavigate ung codebase**

**Pages**

- page.js (src/app) - the home page; lists the sections in the order they appear. This only lists the sections in order (Navbar, Hero, About and the 3D logo), because each of those lives in its own component file, so the page can be read at a glance and each part can be edited without touching the rest. (parang index.html, but this is the main file where u paste the reusable components).
- layout.js (src/app) - wraps every page; loads the fonts and sets the browser tab title.
- globals.css (src/app) - colors, fonts, text sizes, hero settings and text styles.
- icon.svg (src/app) - the small logo shown on the browser tab; replace it to change the tab icon.

**Components**

- Navbar (layout/Navbar.jsx) - the top bar with the spinning logo and the links.
- SmoothScroll (layout/SmoothScroll.jsx) - turns on smooth scrolling for the page.
- Hero (sections/Hero/Hero.jsx) - the first screen; arranges every hero piece into rows.
- HeroTagline (sections/Hero/HeroTagline.jsx) - the I TRANSFORM IDEAS tagline and the name tag.
- HeroWord (sections/Hero/HeroWord.jsx) - the big SHER and DEV_ text.
- HeroPhases (sections/Hero/HeroPhases.jsx) - the four guide lines, 001 to 004.
- HeroIndexList (sections/Hero/HeroIndexList.jsx) - the IDX label and list at the bottom-left.
- HeroImage (sections/Hero/HeroImage.jsx) - the hero photo.
- About (sections/About/About.jsx) - the About section.
- Button (ui/Button.jsx) - the button style; its colors are in VARIANTS.
- Section (ui/Section.jsx) - standard spacing and width for any new section.
- SectionFade (ui/SectionFade.jsx) - a smooth fade to black.
- LogoAnchor (ui/LogoAnchor.jsx) - an invisible box that marks where the 3D logo sits.

**Reusable Pieces (use them anywhere)**

- Button (ui/Button.jsx) - write Button href="#link" for a link, or add variant="outline" for the outlined style.
- Section (ui/Section.jsx) - wrap a new section in it to get the standard spacing and width; give it an id so navbar links can jump to it.
- SectionFade (ui/SectionFade.jsx) - drop it inside a section to fade its bottom into black (or any color with color="...").
- Text style classes - type-h1, type-h2, type-h3, type-body and type-label; add one to any text to match the site's fonts and sizes.
- Color classes - bg-primary, bg-secondary, bg-night, text-ink, text-secondary and so on, from the Colors list in globals.css.
- Spacing classes - px-gutter (page edges), py-section (space around a section), h-nav (navbar height), max-w-content (widest content).
- Corner class - rounded-button (6px corners).
- usePrefersReducedMotion (hooks) - tells any animation if the visitor asked for less motion.
- gsap (lib/gsap.js) - import gsap and ScrollTrigger from here for any new scroll animation.
- readCssVar (lib/readCssVar.js) - reads a color or value from globals.css inside JavaScript.

**Text**

- Hero text - src/content/hero.js.
- About text - src/content/about.js.
- Navbar links - src/content/navigation.js.
- Tab title and description - src/content/site.js.

**Colors**

- Brand colors - the Colors list at the top of globals.css (primary, secondary, ink, night).
- Using them in Tailwind - write bg-primary, text-secondary, border-ink and so on.

**Fonts**

- Heading font - Helvetica, set in --font-heading in globals.css.
- Body font - Source Sans 3, loaded in layout.js and set in --font-body in globals.css.
- Changing a font - load the new font in layout.js, then put its name in --font-heading or --font-body.

**Font Sizes and Text Styles**

- Sizes - --text-h1, --text-h2, --text-h3 and --text-body in globals.css.
- Hero sizes - --text-hero and --text-hero-tagline (phones at the top of globals.css, laptops in the 1024px block).
- Text style classes - type-h1, type-h2, type-h3, type-body, type-label, type-hero and type-hero-tagline; each sets font, size and weight together.
- Font weights - bold is 700 and body text is 300, set inside the text style classes in globals.css.

**Tailwind Styling (ung syntax halos similar lang sa bootstrap, difference is may design freedom ka sa tailwind compared sa bootstrap with fixed styling kadating sa mga ready made components nya)**

- Where to style - the className on each element inside the component files.
- Custom classes - every value in the Design tokens part of globals.css becomes a class, such as px-gutter, h-nav, rounded-button and max-w-content.
- Spacing - --spacing-gutter (page edges), --spacing-nav (navbar height) and --spacing-section (space around sections).
- Button corners - --radius-button.
- Section width - --container-content.

**Screen Sizes (Media Queries)**

- Phones and tablets - the default styles, with no prefix.
- Laptops, 1024px and up - classes starting with lg: and the 1024px block in globals.css.
- Desktops, 1280px and up - the 1280px block in globals.css (hero photo size and position).

**Grids and Layout**

- Hero rows - Hero.jsx; stacked on phones, three staggered rows on laptops.
- Guide line grid - HeroPhases.jsx; grid-cols-4 on phones, spread edge to edge on laptops.
- Section layout - About.jsx uses Section for spacing and centers its content.

**Hero Background and Photo**

- Background gradient - --hero-gradient in globals.css.
- Fade to black - --hero-fade-start (where it starts) and --hero-fade-tail (how far it runs past the hero).
- Photo position and size - --hero-image-x, --hero-image-top and --hero-image-height in globals.css.
- Changing the photo - replace public/images/hero_image.png, then run npm run hero-image.
- Purple reflection on the photo - LIGHT in scripts/prepare-hero-image.mjs, then run npm run hero-image again.

**About Section**

- Background color - change bg-night in the className of Section in About.jsx (for example bg-primary).
- Black used across the site - --color-night in globals.css; changing it also changes the page background and the fade to black.
- Spacing - the pt-[...] value in About.jsx (space above) and --spacing-section in globals.css (space below).
- Heading, text and button - type-h1, type-body and Button in About.jsx; the words are in src/content/about.js.
- Logo landing spot - the LogoAnchor box at the top of About.jsx; its size is --about-logo-size in globals.css.

**3D Logo**

- Logo shape - public/logo/sherdev-mark.svg; both 3D logos are built from it.
- Model - three/Logo3D.jsx; builds the 3D logo and sets its shine (roughness and metalness).
- Colors - --color-brand-purple (front) and --color-secondary (sides) in globals.css.
- Thickness and rounded edges - LOGO_MODEL in src/config/animation.js.
- Lighting - three/LogoLights.jsx; the brightness and direction of each light.
- Sizes - --hero-logo-size, --about-logo-size and --nav-logo-size in globals.css.

**Spinning Navbar Logo**

- Component - three/NavLogoScene.jsx; spins the small logo in the navbar.
- Spin speed - NAV_LOGO secondsPerTurn in src/config/animation.js.
- Size - NAV_LOGO scale in src/config/animation.js.

**Travelling 3D Logo**

- Component - three/TravellingLogoScene.jsx; draws the big logo and moves it from the hero to About.
- Scroll link - hooks/useLogoScrollJourney.js; ties the movement to the scrollbar.
- Start and end points - the LogoAnchor boxes in Hero.jsx and About.jsx.
- Tumble, float and fade-in - LOGO_JOURNEY in src/config/animation.js.

**Other Animations**

- Hero text fade-in - HERO_INTRO in src/config/animation.js.
- SHER and DEV_ growing on scroll - hooks/useHeroWordmarkScroll.js; how big they grow is HERO_WORDMARK_SCROLL in src/config/animation.js; laptops and desktops only.
- Smooth scrolling - SMOOTH_SCROLL in src/config/animation.js.
- Slower devices - RENDER_QUALITY in src/config/performance.js.

**Adding a New Section**

- Text - make a new file in src/content.
- Component - make it in src/components/sections and wrap it in Section.
- Page - add it inside main in src/app/page.js.

**Notes**

- Moving the project - copy it without node_modules and .next, then run npm install on the new computer.
- Unused packages - @react-three/drei and framer-motion are installed but not used.
- Helvetica on Windows - Windows does not have Helvetica, so it shows Arial instead.
