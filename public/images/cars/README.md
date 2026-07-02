# Car photos go here

This folder is empty by design — no broken third-party URLs are used anywhere
in this project. Cars currently render with an elegant gradient + silhouette
placeholder (see `src/components/CarImage.jsx`).

To use real photos:

1. Add an image file here, e.g. `swift.jpg`, `creta.jpg`, `nexon.jpg`.
2. Open `src/data/carsData.js` and set the `image` field for that car to
   `/images/cars/swift.jpg` (path starts with `/images/cars/`, matching this
   folder).
3. Save and reload — `CarImage.jsx` will automatically display the photo,
   lazy-loaded, and will silently fall back to the placeholder design again
   if the file is ever missing or fails to load. No code changes needed.

Recommended: JPG/WebP, landscape, at least 480x320px, under 200KB each for
fast loading.
