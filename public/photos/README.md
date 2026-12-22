# Bundled family photos

Place permanent photos in this folder and list them in `manifest.json`.

Example:

```json
{
  "photos": [
    {
      "treeId": "younggren-solem",
      "personId": "franz",
      "file": "franz-younggren.jpg",
      "caption": "Franz Younggren",
      "year": "1930",
      "primary": true
    }
  ]
}
```

The app loads this manifest with `import.meta.env.BASE_URL`, so GitHub Pages (`/familytree/`) and local preview both resolve the files. Visitor-uploaded photos stay in the browser's IndexedDB and are merged with these bundled photos.

The bundled portraits of Bishop Peder Jenssøn Schjelderup (`bpPeder`) and Reinhold Ziegler (`reinhold`) are listed in `manifest.json`. The same images, plus four other historical likenesses, are also served from `public/portraits/` for the Highlights gallery.
