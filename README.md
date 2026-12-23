# Family Trees

Interactive family-history site for four grandparent branches: Younggren & Solem, Anderson, Gendron, and Villeneuve. A Historical Highlights tab collects royalty, office, wars, tidbits, and surviving portraits across all four trees.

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

## Grandparent trees

Each tree is a typed module:

| Tree | File | Status |
| --- | --- | --- |
| Younggren & Solem | `src/data/trees/younggren-solem.ts` | complete |
| Anderson | `src/data/trees/andersson.ts` | complete |
| Gendron | `src/data/trees/gendron.ts` | complete |
| Villeneuve | `src/data/trees/villeneuve.ts` | complete |

1. Edit the matching file under `src/data/trees/`.
2. Keep the `FamilyTreeDataset` shape from `src/data/types.ts` (`meta`, `people`, `sources`, `places`, `timeline`, `research`, `methodology`).
3. Set `meta.status` to `"in-progress"` or `"complete"` and fill `meta.anchorIds` / `meta.childIds` so the fan and pedigree layouts know the starting couple and their children.
4. The registry in `src/data/trees/index.ts` already exports all four trees as `FAMILY_TREES`. Adding a fifth tree means creating a module and appending it to that array.

The trees show deceased and historical people. Living siblings, grandchildren, and later descendants are omitted.

## Historical Highlights

The **Highlights** tab is shared across the four trees. It includes:

- A gallery of six surviving portraits and likenesses, with museum, photographer, and license credits
- 35 curated cards in Royalty & Courts, Bishops & Office, Wars & Military, and Historical Tidbits
- Category and branch filters
- Ancestor chips that open the matching tree and person profile

Portrait files live in `public/portraits/` and are loaded with `import.meta.env.BASE_URL`, so they resolve under `/familytree/` on GitHub Pages.

## Photos

Click a person in the tree or directory to open the detail panel, then use **Photos**.

- Upload with the button or drag-and-drop (`image/*`, multiple files). Optional caption and year apply to that batch.
- Images are resized to a 1400px longest side and stored in IndexedDB, keyed by tree and person, so they survive reloads.
- Mark a photo as the primary portrait to show it on the tree node and directory card.
- Open a photo to view it full size, edit the caption or year, set the portrait, or delete it.

**Family Backup** in the header exports locally stored person photos, family stories, and story photos as JSON, and imports that file on another device or browser. Older photo-only backup files still import.

## Family Stories

The **Stories** tab is shared across the four trees. It is for written stories, photos, or both that are not attached to one person.

- Add a title, optional date or year, optional place or caption, and an optional family branch. The default is the whole family.
- Text-only and photo-only items both work. No person is required.
- Open a story to read the full text with line breaks kept, enlarge photos, edit the item, or delete it after confirmation.
- Items are saved in this browser on this device. Use Family Backup to move them to another device.

The app asks the browser for persistent storage when that API is available.

### Permanent photos for every visitor

Visitor uploads stay in that browser. To publish photos with the site:

1. Put image files in `public/photos/`.
2. List them in `public/photos/manifest.json`:

```json
{
  "photos": [
    {
      "treeId": "younggren-solem",
      "personId": "bpPeder",
      "file": "bishop-peder-schjelderup.jpg",
      "caption": "Bishop Peder Jenssøn Schjelderup",
      "year": "c. 1761",
      "primary": true
    }
  ]
}
```

The app loads the manifest with `import.meta.env.BASE_URL` and merges bundled photos with IndexedDB photos. Bishop Peder Jenssøn Schjelderup and Reinhold Ziegler already have bundled portraits.
