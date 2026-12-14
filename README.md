# Teetherly — E-commerce Frontend

A multi-page e-commerce frontend for baby products, developed as a first-year academic web development project (2025–2026). The project demonstrates vanilla JavaScript, DOM manipulation, client-side state management and Bootstrap-based interface design.

## Live demo

[Explore the live e-commerce frontend](https://zakariabentabrich048-dot.github.io/teetherly-ecommerce-frontend/)

[![Frontend smoke test](https://github.com/zakariabentabrich048-dot/teetherly-ecommerce-frontend/actions/workflows/frontend-smoke.yml/badge.svg?branch=main)](https://github.com/zakariabentabrich048-dot/teetherly-ecommerce-frontend/actions/workflows/frontend-smoke.yml)

This is an academic demonstration; no real orders or payments are processed.

## Technologies

- HTML5 and CSS3
- JavaScript (vanilla JS)
- Bootstrap 5.3.8 and Bootstrap Icons
- Web Storage API (localStorage)
- Git and GitHub
- SonarQube / GitHub Actions configuration for code analysis

## Features

- Dynamic product catalog with prices, discounts, stock indicators and sample ratings.
- Product search, filtering and sorting.
- Individual product pages with related products and quantity selection.
- Shopping cart and wishlist with browser-local persistence and item removal.
- Checkout page with a cart summary.
- Home, shop, about, contact, privacy and terms pages.

## Getting started

No package installation, database or build step is required.

1. Clone the repository:

   ```bash
   git clone https://github.com/zakariabentabrich048-dot/teetherly-ecommerce-frontend.git
   cd teetherly-ecommerce-frontend
   ```

2. Open the repository in VS Code.
3. Open `index.html` using the Live Server extension.

Alternatively, if Python 3 is installed, run:

```bash
python -m http.server 8000
```

Then visit [http://localhost:8000/](http://localhost:8000/). Internet access is needed for the Bootstrap CDN dependencies and any external assets.

## Project structure

```text
teetherly-ecommerce-frontend/
├── index.html              # Home page
├── pages/                  # Shop, product, cart, wishlist, checkout and information pages
├── assets/
│   ├── css/                # Custom styles
│   ├── js/                 # Product data and application scripts
│   └── images/             # Local image assets
├── .github/workflows/sonarqube.yml
├── sonar-project.properties
└── README.md
```

All application pages are linked using paths relative to the project or its script directory. This lets the site run from a local server or a repository subdirectory. If you previously ran the old folder layout and see missing cart images, clear the old `cart` and `wishlist` entries in browser local storage and add products again.

## Browser tests

Run the smoke test locally from the repository root:

```bash
npm install --no-save --package-lock=false playwright@1.51.1
npx playwright install chromium
```

Start the local HTTP server as described above, then run `node tests/browser-smoke.mjs` in a separate terminal. GitHub Actions also runs this test automatically.

## Static hosting

The root `index.html` and project-relative asset URLs support GitHub Pages. The project is published from the `main` branch (root) using GitHub Pages. No backend, contact submission, or payment processing is provided.

## Scope and limitations

This is an educational frontend prototype, not the live Teetherly WooCommerce store. Product data is sample data; the cart and wishlist are stored locally in the browser. It does not provide a backend, server-side inventory management or real payment processing. The SonarQube workflow is present, but a successful analysis is not claimed here.

## Future improvements

- Consolidate repeated JavaScript logic into reusable modules.
- Improve the naming conventions of individual image assets.
- Review accessibility, responsive behavior and image usage rights.
- Expand automated test coverage and review assets used in the public demo.

## Author

**Zakaria Ben Tabrich** — Full-stack web development trainee, CMC Tamesna, Morocco.

[GitHub](https://github.com/zakariabentabrich048-dot/)
