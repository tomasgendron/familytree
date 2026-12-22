import type { FamilyTreeDataset } from "../types";

export const andersson: FamilyTreeDataset = {
  meta: {
    id: "andersson",
    title: "Andersson Family Tree",
    shortTitle: "Andersson",
    subtitle: "Swedish grandparent branch",
    status: "in-progress",
    origin: "Ore parish, Dalarna, Sweden",
    summary:
      "Research on the Andersson grandparent branch is currently underway. This tree will cover the Swedish line from Ore parish in Dalarna.",
    dataFile: "src/data/trees/andersson.ts",
    branches: [{ id: "andersson", label: "Andersson (Swedish)", color: "#3F5E78" }],
    anchorIds: [],
    childIds: [],
    placeholderHint:
      "Add people, sources, places, and timeline events to src/data/trees/andersson.ts. Keep the same FamilyTreeDataset shape used by younggren-solem.ts. When the first people are added, set meta.status to \"complete\" or leave it as \"in-progress\" while research continues.",
  },
  people: [],
  sources: [],
  places: [],
  timeline: [],
  research: [
    {
      heading: "Research underway",
      paras: [
        {
          text: "The Andersson branch is the Swedish grandparent line associated with Ore parish in Dalarna. Parish-register work is in progress; no people have been entered in this data file yet.",
          refs: [],
        },
      ],
    },
  ],
  methodology: [
    "Populate src/data/trees/andersson.ts with verified records only. Follow the Person, SourceEntry, PlaceEntry, and TimelineEvent types in src/data/types.ts.",
  ],
};
