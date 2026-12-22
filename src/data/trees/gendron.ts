import type { FamilyTreeDataset } from "../types";

export const gendron: FamilyTreeDataset = {
  meta: {
    id: "gendron",
    title: "Gendron Family Tree",
    shortTitle: "Gendron",
    subtitle: "French-Canadian grandparent branch",
    status: "planned",
    origin: "French Canada",
    summary:
      "The Gendron grandparent branch is planned. This tree will hold the French-Canadian line once research is compiled.",
    dataFile: "src/data/trees/gendron.ts",
    branches: [{ id: "gendron", label: "Gendron (French-Canadian)", color: "#6B4F3A" }],
    anchorIds: [],
    childIds: [],
    placeholderHint:
      "Add people, sources, places, and timeline events to src/data/trees/gendron.ts. Keep the same FamilyTreeDataset shape used by younggren-solem.ts, then set meta.status to \"in-progress\" or \"complete\".",
  },
  people: [],
  sources: [],
  places: [],
  timeline: [],
  research: [
    {
      heading: "Coming soon",
      paras: [
        {
          text: "The Gendron French-Canadian grandparent branch has not been entered yet. When records are ready, add them to the Gendron data module and the same five views will render automatically.",
          refs: [],
        },
      ],
    },
  ],
  methodology: [
    "Populate src/data/trees/gendron.ts with verified records only. Follow the Person, SourceEntry, PlaceEntry, and TimelineEvent types in src/data/types.ts.",
  ],
};
