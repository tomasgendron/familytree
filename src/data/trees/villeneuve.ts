import type { FamilyTreeDataset } from "../types";

export const villeneuve: FamilyTreeDataset = {
  meta: {
    id: "villeneuve",
    title: "Villeneuve Family Tree",
    shortTitle: "Villeneuve",
    subtitle: "French-Canadian grandparent branch",
    status: "planned",
    origin: "French Canada",
    summary:
      "The Villeneuve grandparent branch is planned. This tree will hold the French-Canadian line once research is compiled.",
    dataFile: "src/data/trees/villeneuve.ts",
    branches: [{ id: "villeneuve", label: "Villeneuve (French-Canadian)", color: "#4F5D4A" }],
    anchorIds: [],
    childIds: [],
    placeholderHint:
      "Add people, sources, places, and timeline events to src/data/trees/villeneuve.ts. Keep the same FamilyTreeDataset shape used by younggren-solem.ts, then set meta.status to \"in-progress\" or \"complete\".",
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
          text: "The Villeneuve French-Canadian grandparent branch has not been entered yet. When records are ready, add them to the Villeneuve data module and the same five views will render automatically.",
          refs: [],
        },
      ],
    },
  ],
  methodology: [
    "Populate src/data/trees/villeneuve.ts with verified records only. Follow the Person, SourceEntry, PlaceEntry, and TimelineEvent types in src/data/types.ts.",
  ],
};
