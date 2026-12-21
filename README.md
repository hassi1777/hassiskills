# HassiSkills

**Learn. Build. Grow.**

HassiSkills is a practical digital skills institute in Pakistan. This repository contains the official HassiSkills website — a fast, responsive, multi-page site built with plain HTML, CSS and JavaScript (no frameworks, no build step).

## Pages

| Page | File | Description |
| --- | --- | --- |
| Home | `index.html` | Hero with particle constellation effect, featured courses, why-us, how it works, student stories |
| Courses | `courses.html` | All four career tracks with full curriculum, projects, tools and career outcomes |
| About | `about.html` | Mission, vision, values and the student journey |
| Contact | `contact.html` | Contact details, message form and FAQ |
| Enroll | `enroll.html` | Enrollment form with course pre-selection (`enroll.html?course=web`) |

## Career Tracks

- **Web Development** — HTML, CSS, JavaScript, React, Node.js, MongoDB (6 months)
- **App Development** — Flutter, Dart, React Native, Firebase (5 months)
- **Game Development** — Unity, C#, Unreal Engine (6 months)
- **Software Development** — Python, Java, Data Structures & Algorithms (7 months)

## Features

- Particle network constellation animation in the hero (canvas, mouse-reactive, respects `prefers-reduced-motion`)
- Dark / light theme with saved preference and no flash on load
- Fully responsive layout with mobile menu and course dropdown
- Course filtering with deep links (`courses.html#web`)
- Scroll-reveal animations, FAQ accordion, form validation
- SEO meta tags, Open Graph tags and SVG favicon

## Tech Stack

- HTML5, CSS3 (custom properties, grid, flexbox)
- Vanilla JavaScript (ES6)
- [Inter](https://fonts.google.com/specimen/Inter) font, [Font Awesome](https://fontawesome.com) icons

## Run Locally

No build step needed. Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

## Deploy

The site is static and can be hosted free on GitHub Pages:
**Settings → Pages → Branch: `main` / (root) → Save.**

---

© HassiSkills. All rights reserved.
