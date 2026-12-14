# Teetherly — E-commerce Frontend

A multi-page e-commerce frontend for baby products, developed as a first-year academic web development project (2025–2026). The project demonstrates vanilla JavaScript, DOM manipulation, client-side state management and Bootstrap-based interface design.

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
3. Open `project js/teetherly.html` using the Live Server extension.

Alternatively, if Python 3 is installed, run:

```bash
python -m http.server 8000
```

Then visit [http://localhost:8000/project%20js/teetherly.html](http://localhost:8000/project%20js/teetherly.html). Internet access is needed for the Bootstrap CDN dependencies and any external assets.

## Project structure

```text
teetherly-ecommerce-frontend/
├── .github/workflows/sonarqube.yml
├── sonar-project.properties
├── README.md
└── project js/
    ├── teetherly.html       # Home page
    ├── shop.html            # Product catalog
    ├── singleproduct.html   # Product details
    ├── cart.html
    ├── wishlist.html
    ├── checkout.html
    ├── about.html
    ├── contactUs.html
    ├── privacy.html
    ├── terms.html
    ├── main.css             # Custom styles
    ├── data.js              # Sample product data
    ├── main.js
    ├── homeprod.js
    ├── forprod.js
    ├── filter_sortby.js
    ├── search.js
    ├── cart.js
    ├── updatecart.js
    ├── wishlist.js
    ├── checkout.js
    └── ...                  # Additional scripts and image assets
```

## Scope and limitations

This is an educational frontend prototype, not the live Teetherly WooCommerce store. Product data is sample data; the cart and wishlist are stored locally in the browser. It does not provide a backend, server-side inventory management or real payment processing. The SonarQube workflow is present, but a successful analysis is not claimed here.

## Future improvements

- Consolidate repeated JavaScript logic into reusable modules.
- Improve the project folder structure and naming conventions.
- Review accessibility, responsive behavior and image usage rights.
- Add automated tests and a public demo using appropriately licensed assets.

## Author

**Zakaria Ben Tabrich** — Full-stack web development trainee, CMC Tamesna, Morocco.

[GitHub](https://github.com/zakariabentabrich048-dot/)
