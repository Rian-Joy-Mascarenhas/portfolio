# Rian Joy Mascarenhas · Portfolio

Personal portfolio website for **Rian Joy Mascarenhas**, an MCA candidate at Manipal Institute of Technology (MIT Manipal), showcasing selected full-stack web applications, applied machine learning work, team software projects, and academic coursework.

Built with plain semantic HTML, modern CSS, and vanilla JavaScript—requiring no package installation, bundler, or build pipeline.

---

## Overview

The single-page site in `index.html` is structured into four main sections:

- **Header & Hero:** Custom emblem (`assets/icon.png`), section navigation (`Work`, `About`, `Contact`), professional overview, portrait (`assets/studio.webp`), and quick links.
- **Selected Work (`#work`):** Highlights four projects with source repository links, role summaries, technology tags, and interface previews:
  - **Matchday Pro** *(Featured · Applied Machine Learning)* — Football match predictor translating historical results, Elo ratings, and FIFA rankings into match probabilities via a Streamlit dashboard, evaluated on a chronological holdout (`Python`, `scikit-learn`, `Streamlit`). [Repository](https://github.com/Rian-Joy-Mascarenhas/world-cup-predictor)
  - **Smart Warehouse** *(Full-stack Web App)* — Inventory, sales, and invoicing application featuring a PDF invoice generation workflow, form validation, and password reset support (`Flask`, `MongoDB`, `ReportLab`). [Repository](https://github.com/Rian-Joy-Mascarenhas/smart-warehouse)
  - **CampusEvent** *(Course Team Project)* — Shared university platform for students, organizers, and administrators; contributed the admin dashboard, initial reporting views, and organizer account setup (`PHP`, `MariaDB`, `JavaScript`). [Repository](https://github.com/Ohil09/campus-event-management) · [Merged PR #8](https://github.com/Ohil09/campus-event-management/pull/8)
  - **Data Cleaning Env** *(Hackathon Team Project)* — OpenEnv agent environment for practicing dataset cleaning on missing values, inconsistent formats, and duplicates with an automated grader (`Python`, `OpenEnv`, `Docker`). [Team Repository](https://github.com/elveena-castelino/data-cleaning-env)
- **About (`#about`):** Background on MCA studies at MIT Manipal (C++, Oracle PL/SQL, web engineering, and research on medical image registration), paired with links to [MCA coursework](https://github.com/Rian-Joy-Mascarenhas/MCA) and [LeetCode solutions](https://github.com/Rian-Joy-Mascarenhas/leetcode-solutions).
- **Contact (`#contact`):** Direct email link (`mailto:`) paired with progressive-enhancement one-click email copying powered by `script.js`.

---

## Key Features

- **Zero-dependency static architecture:** Runs directly from static files (`index.html`, `styles.css`, `script.js`) with no third-party CDN calls.
- **Self-hosted typography:** Variable and weighted `.woff2` fonts bundled locally in `assets/fonts/` (`Manrope`, `Newsreader` italic, and `IBM Plex Mono`) for offline reliability and fast first paint.
- **Responsive editorial layout:** CSS Grid and Flexbox layouts with responsive breakpoints (`64rem`, `50rem`, `39rem`), framed WebP interface previews, and a pure-CSS data transformation visual for **Data Cleaning Env**.
- **Accessibility & progressive enhancement:** Skip-to-content navigation, semantic landmarks, `focus-visible` outlines, `prefers-reduced-motion` support, and a deferred clipboard script (`script.js`) that reveals the **Copy email** control only when `navigator.clipboard` is available.

---

## Repository Structure

```text
.
├── index.html                          # Main semantic markup and project content
├── styles.css                          # Design tokens, typography, layout, and responsive rules
├── script.js                           # Progressive-enhancement clipboard copy behavior
├── README.md                           # Project documentation
└── assets/
    ├── icon.png                        # Site favicon and header emblem
    ├── studio.webp                     # Hero portrait photograph
    ├── football.webp                   # Matchday Pro interface preview
    ├── warehouse.webp                  # Smart Warehouse interface preview
    ├── campus.webp                     # CampusEvent interface preview
    └── fonts/
        ├── manrope.woff2               # Manrope sans-serif font
        ├── manrope-OFL.txt             # Manrope SIL Open Font License
        ├── newsreader-italic.woff2     # Newsreader italic display serif
        ├── newsreader-OFL.txt          # Newsreader SIL Open Font License
        ├── ibm-plex-mono.woff2         # IBM Plex Mono monospace font
        └── ibm-plex-mono-OFL.txt       # IBM Plex Mono SIL Open Font License
```

---

## Running Locally

Serve the repository root over a local HTTP server (recommended over opening `index.html` via `file://` so browser APIs such as `navigator.clipboard` work consistently):

**macOS / Linux:**

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

**Windows (PowerShell):**

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Then open `http://127.0.0.1:8000` in your browser.

---

## Deployment

Because all HTML, CSS, JavaScript, images, and fonts are static and relative to the repository root, the site can be deployed directly from the repository root on any static host, including **GitHub Pages**.

---

## Credits & Licenses

- Project cards link directly to their respective source repositories and team contributions.
- Bundled fonts (**Manrope**, **Newsreader**, and **IBM Plex Mono**) are distributed under the SIL Open Font License; full license texts are included in `assets/fonts/`.
