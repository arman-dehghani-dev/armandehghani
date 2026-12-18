# Arman Dehghani — Personal Portfolio

A responsive personal portfolio built with **HTML, CSS, JavaScript and Bootstrap 5**.

## Project structure

```text
arman-portfolio/
├── index.html
├── assets/
│   └── images/
│       ├── arman.png
│       └── icon.png
├── css/
│   └── style.css
├── js/
│   └── main.js
├── .gitignore
├── .nojekyll
└── README.md
```

## Features

- Responsive layout using Bootstrap
- English and Persian language switcher (including RTL layout)
- Dark and light themes, saved in `localStorage`
- Typing animation in the hero section
- Scroll reveal effects and animated skill bars
- Active navigation state and back-to-top button
- Contact link using email

## Run locally

No build step or package installation is required.

1. Download or clone this repository.
2. Open `index.html` in a browser.

For a more reliable local preview, use the **Live Server** extension in Visual Studio Code.

## Publish with GitHub Pages

1. Create a GitHub repository (for example, `arman-portfolio`).
2. Upload the contents of this folder to the repository's root. `index.html` must be in the root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`, then save.
6. Wait for GitHub Pages to publish the site. The published URL will appear in the Pages section.

## Before publishing

Please review and update these items so the public portfolio is accurate:

- The university text currently says **“Pardis University, Shiraz”** in the HTML. Change it if that is not the university name you want to publish.
- The four project cards are sample portfolio entries. Replace their descriptions and `href="#projects"` placeholder links with real project/demo URLs when those projects are ready.
- Confirm that the listed skill percentages, contact email, Instagram handle, and location are current and that you want them public.

## Technologies

- HTML5
- CSS3
- JavaScript (Vanilla)
- Bootstrap 5.3.8
- Font Awesome 6.7.2
- Google Fonts — Vazirmatn

External libraries and fonts are loaded from their respective CDNs, so an internet connection is needed for those resources.
