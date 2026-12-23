export type TreeStatus = "complete" | "in-progress" | "planned";

export interface BranchStyle {
  id: string;
  label: string;
  color: string;
}

export interface TreeMeta {
  id: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  status: TreeStatus;
  origin: string;
  summary: string;
  dataFile: string;
  branches: BranchStyle[];
  anchorIds: string[];
  childIds: string[];
  defaultPersonId?: string;
  defaultSourceId?: string;
  defaultPlaceId?: string;
  placeholderHint?: string;
}

export interface Person {
  id: string;
  name: string;
  short: string;
  branch: string;
  gen: number;
  tree: boolean;
  lifespan: string;
  born?: string;
  died?: string;
  parents?: string[];
  spouse?: string;
  children?: string[];
  siblings?: string[];
  story: string;
  notes?: string[];
  sources: string[];
  places: string[];
}

export interface TimelineEvent {
  year: string;
  sort: number;
  title: string;
  text: string;
  people: string[];
}

export interface PlaceEntry {
  id: string;
  name: string;
  region: string;
  lat: number;
  lng: number;
  era: string;
  eras: string[];
  text: string;
  people: string[];
}

export interface SourceEntry {
  id: string;
  title: string;
  kind: string;
  repo: string;
  date: string;
  href?: string;
  place: string;
  people: string[];
  facts: string[];
  original?: string;
  translation?: string;
}

export interface ResearchParagraph {
  text: string;
  refs: string[];
}

export interface ResearchChapter {
  heading: string;
  paras: ResearchParagraph[];
}

export interface FamilyTreeDataset {
  meta: TreeMeta;
  people: Person[];
  sources: SourceEntry[];
  places: PlaceEntry[];
  timeline: TimelineEvent[];
  research: ResearchChapter[];
  methodology: string[];
}

export interface BundledPhoto {
  treeId: string;
  personId: string;
  file: string;
  caption?: string;
  year?: string;
  primary?: boolean;
}

export interface PhotoManifest {
  photos: BundledPhoto[];
}

export interface StoredPhoto {
  id: string;
  treeId: string;
  personId: string;
  caption: string;
  year: string;
  isPrimary: boolean;
  mime: string;
  blob: Blob;
  createdAt: number;
  source: "local" | "bundled";
  bundledUrl?: string;
}

export interface PhotoBackupRecord {
  id: string;
  treeId: string;
  personId: string;
  caption: string;
  year: string;
  isPrimary: boolean;
  mime: string;
  createdAt: number;
  dataUrl: string;
}

export interface PhotoBackupFile {
  version: 1;
  exportedAt: string;
  photos: PhotoBackupRecord[];
}

export type StoryBranch = "family" | "younggren-solem" | "andersson" | "gendron" | "villeneuve";

export interface FamilyStory {
  id: string;
  title: string;
  body: string;
  date: string;
  place: string;
  branch: StoryBranch;
  createdAt: number;
  updatedAt: number;
}

export interface StoredStoryPhoto {
  id: string;
  storyId: string;
  caption: string;
  mime: string;
  blob: Blob;
  createdAt: number;
}

export interface StoryBackupRecord {
  id: string;
  title: string;
  body: string;
  date: string;
  place: string;
  branch: StoryBranch;
  createdAt: number;
  updatedAt: number;
}

export interface StoryPhotoBackupRecord {
  id: string;
  storyId: string;
  caption: string;
  mime: string;
  createdAt: number;
  dataUrl: string;
}

export interface FamilyBackupFile {
  version: 1 | 2;
  exportedAt: string;
  photos: PhotoBackupRecord[];
  stories?: StoryBackupRecord[];
  storyPhotos?: StoryPhotoBackupRecord[];
}
