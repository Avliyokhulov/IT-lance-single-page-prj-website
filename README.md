# IT-Lance Landing Page

A one-page landing website for a video surveillance installation company. I built it from a Figma mockup using HTML, CSS and vanilla JavaScript.

![IT-Lance landing page](screenshots/desktop.png)

**Live demo:** [https://it-lance-single-page-prj-website.netlify.app](https://it-lance-single-page-prj-website.netlify.app)

## About

This is a practice project. I took a one-page Figma design and turned it into a working web page. The page text is in Russian, the same as in the mockup. Some texts (customer reviews, long paragraph) are placeholders from the mockup.

## Features

- Desktop layout built from the Figma mockup
- Page sections: hero, features, business solutions, camera catalog, image quality, "how it works", customer reviews slider, FAQ, request form
- FAQ accordion: click a question to open or close its answer
- Looping reviews slider with arrow buttons, dot navigation, keyboard arrows and swipe (pointer events)
- Custom web fonts (Circe) and WebP images
- Request form (front-end only, it does not send data yet)

## Tech stack

- HTML5
- CSS3 (10 stylesheets, one per page section, Flexbox)
- JavaScript (ES6, no libraries)

## What I practiced

- Converting a Figma design into HTML and CSS
- Splitting CSS into separate files by section
- DOM events and class toggling (accordion and slider)
- Pointer events for swipe and keyboard events for arrow keys
- Using custom fonts and WebP images

## Known limitations

- **Desktop only.** The original mockup is a single desktop frame, so the page is designed for wide screens and is not responsive.
- The request form has no backend.
- The language switcher (Ru / Uz / Eng) is part of the design and is not functional yet.

## Project structure

```
IT-lance-single-page-prj-website/
├── index.html
├── CSS/          # one stylesheet per section
├── js/
│   └── main.js   # FAQ accordion and slider
├── Image/
└── font/Circe/
```

## Run locally

```bash
git clone https://github.com/Avliyokhulov/IT-lance-single-page-prj-website.git
cd IT-lance-single-page-prj-website
```

Then open `index.html` in your browser. No build step is needed.

## Author

**[Avliyokhulov]** · Junior Frontend Developer · Tashkent, Uzbekistan
Telegram: [@Avliyokhulov694] · Email: [avliyoqulovr694@email.com] · GitHub: [github.com/Avliyokhulov](https://github.com/Avliyokhulov)
