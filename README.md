# Braden Wright — Portfolio

My personal portfolio showcasing front-end development, professional
experience, and selected projects.

**[View live site](https://braden-wright.dev/)**

## Features

- Project previews with links to live applications and source code
- Interactive component demos embedded from CodePen
- Light and dark themes with session persistence
- Responsive layouts and mobile navigation
- Scroll-triggered animations

## Built with

- React 18 and JavaScript
- Sass/SCSS
- React Icons
- Create React App

## Run locally

Install Node.js and npm, then:

```bash
git clone https://github.com/brad0s/my-portfolio-v2.git
cd my-portfolio-v2
npm ci
npm start
```

Open http://localhost:3000.

## Production build

```bash
npm run build
```

The generated site is written to `build/`.

## Project structure

```text
src/
├── components/    # Page sections and reusable components
├── context/       # Theme state
├── data/          # Project descriptions, experience, and links
├── images/        # Project screenshots and illustrations
├── styles/        # Shared styles and component SCSS
└── utils/         # Intersection Observer hook and image tilt behavior
```

## Implementation decisions

- **Content:** Project information and links are stored in
  `src/data/data.js`, making content updates straightforward.
- **Theming:** React Context manages the selected theme, with CSS
  custom properties defining the colors.
- **Animation:** Intersection Observer triggers section animations
  as content enters the viewport.
- **Loading performance:** CodePen embeds load lazily, and footer
  icons use explicit imports to keep the JavaScript bundle small.

## Validation

The production build and browser checks cover mobile layouts,
keyboard navigation, theme switching, and deferred embed loading.

Run the component tests:

```bash
npm run test:unit
```

Install Chromium once, then run browser tests against a fresh production build:

```bash
npx playwright install chromium
npm run test:e2e
```

Run both suites with `npm run test:all`. Browser tests cover page loading,
navigation targets, mobile keyboard access, theme persistence, project layouts
at 320px, 390px, and 1280px, and lazy loading of CodePen demos. CodePen responses
are stubbed so its availability does not affect test results.

GitHub Actions runs both suites and the production build on pull requests and
pushes to `main` or `dev`. Failed browser tests include screenshots and traces
in the uploaded Playwright report. Open a local report with
`npx playwright show-report`.

## Contact

- [LinkedIn](https://www.linkedin.com/in/wright-braden/)
- [GitHub](https://github.com/brad0s)
