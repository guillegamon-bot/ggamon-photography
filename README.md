# Guillermo Gamón — Photography Portfolio

A lightweight, static photography portfolio. No framework, database, CMS or build step required.

## Files

- `index.html` — page structure
- `styles.css` — layout, typography and responsive styling
- `content.js` — **the main file you edit to add content**
- `app.js` — navigation, galleries and image lightbox
- `assets/images/` — your photographs
- `assets/fonts/` — Open Sauce font files

## 1. Add the Open Sauce font

Place the official Open Sauce One font files here:

- `assets/fonts/OpenSauceOne-Regular.woff2`
- `assets/fonts/OpenSauceOne-Bold.woff2`

The CSS uses regular (400) for normal text and bold (700) for the name and selected navigation items. If your font files have different filenames, update the two `src` paths at the top of `styles.css`.

## 2. Add photographs

Upload photographs to `assets/images/`. Use simple filenames without spaces, for example:

- `morocco-cover.jpg`
- `morocco-01.jpg`
- `morocco-02.jpg`

Then add their paths in `content.js`.

## 3. Add a new Travel destination

In `content.js`, add another object inside `PORTFOLIO.work.travel.destinations`:

```js
{
  name: "Portugal",
  slug: "portugal",
  cover: "assets/images/portugal-cover.jpg",
  photos: [
    { image: "assets/images/portugal-01.jpg", alt: "Lisbon street" },
    { image: "assets/images/portugal-02.jpg", alt: "Portugal coast" }
  ]
}
```

The destination automatically appears in the Travel hover menu and in the Travel gallery. Clicking it opens its photo collection.

## 4. Add photographs to another category

Add objects to the relevant `photos` array under `architecture`, `portraits` or `street`:

```js
{ image: "assets/images/street-03.jpg", alt: "Street in Asunción" }
```

## 5. Add a category

To add a new Work category, add its data in `content.js`, then add one category link in `index.html` and its display name in `categoryNames` in `app.js`. Existing categories and destinations are data-driven.

## 6. Publish with GitHub and Vercel

1. Create a GitHub repository.
2. Upload the contents of this folder to the repository root.
3. Import the repository into Vercel.
4. Use the default static deployment settings; no build command is needed.

## Notes

- The homepage grid is populated by `PORTFOLIO.home.photos`.
- Hovering a Travel thumbnail displays the destination name.
- Clicking a destination opens its gallery.
- Clicking a photograph opens the large lightbox.
- Use Escape to close; left/right arrow keys to browse.
- On mobile, tap Travel to expand its destinations.
- Replace the sample image paths in `content.js` with your actual files before publishing.
