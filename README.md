# Family Trees

Interactive family-history site for four grandparent branches. The Younggren & Solem tree is fully populated; Andersson, Gendron, and Villeneuve are ready for data.

Live site (after GitHub Pages is enabled): [https://tomasgendron.github.io/familytree/](https://tomasgendron.github.io/familytree/)

## Local development

```bash
npm install
npm run dev
```

The Vite `base` is `/familytree/`, so open [http://localhost:5173/familytree/](http://localhost:5173/familytree/). To use `/` locally:

```bash
VITE_BASE_PATH=/ npm run dev
```

```bash
npm run typecheck
npm run build
npm run preview
```

## One-time GitHub Pages activation

This repository is public, so GitHub Pages works on the Free plan.

1. Open **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Push to `main` (or run the **Deploy to GitHub Pages** workflow manually). The workflow builds the Vite app and publishes `dist/`.

The first deploy will not succeed until Pages is set to GitHub Actions.

## Add or update a grandparent tree

Each tree is a typed module:

| Tree | File | Status |
| --- | --- | --- |
| Younggren & Solem | `src/data/trees/younggren-solem.ts` | complete |
| Andersson | `src/data/trees/andersson.ts` | in-progress |
| Gendron | `src/data/trees/gendron.ts` | planned |
| Villeneuve | `src/data/trees/villeneuve.ts` | planned |

1. Edit the matching file under `src/data/trees/`.
2. Keep the `FamilyTreeDataset` shape from `src/data/types.ts` (`meta`, `people`, `sources`, `places`, `timeline`, `research`, `methodology`).
3. Set `meta.status` to `"in-progress"` or `"complete"` and fill `meta.anchorIds` / `meta.childIds` so the fan and pedigree layouts know the starting couple and their children.
4. The registry in `src/data/trees/index.ts` already exports all four trees as `FAMILY_TREES`. Adding a fifth tree means creating a module and appending it to that array.

Unpopulated trees show a placeholder that points back to the data file, so the UI does not need to change when records are added.

## Photos

Click a person in the tree or directory to open the detail panel, then use **Photos**.

- Upload with the button or drag-and-drop (`image/*`, multiple files). Optional caption and year apply to that batch.
- Images are resized to a 1400px longest side and stored in IndexedDB, keyed by tree and person, so they survive reloads.
- Mark a photo as the primary portrait to show it on the tree node and directory card.
- Open a photo to view it full size, edit the caption or year, set the portrait, or delete it.

**Photos Backup** in the header exports every locally stored photo and its metadata as JSON, and imports that file on another device or browser.

### Permanent photos for every visitor

Visitor uploads stay in that browser. To publish photos with the site:

1. Put image files in `public/photos/`.
2. List them in `public/photos/manifest.json`:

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

The app loads the manifest with `import.meta.env.BASE_URL` and merges bundled photos with IndexedDB photos. An empty example manifest is already in the repository.
