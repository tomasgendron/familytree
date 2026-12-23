import type { FamilyStory, StoredStoryPhoto, StoryBranch } from "../data/types";
import { compressImage } from "./compress";
import { openDb, STORY_PHOTO_STORE, STORY_STORE, txDone } from "./db";

export const STORY_BRANCHES: { id: StoryBranch; label: string }[] = [
  { id: "family", label: "Whole family" },
  { id: "younggren-solem", label: "Younggren & Solem" },
  { id: "andersson", label: "Anderson" },
  { id: "gendron", label: "Gendron" },
  { id: "villeneuve", label: "Villeneuve" },
];

export function storyBranchLabel(branch: StoryBranch): string {
  return STORY_BRANCHES.find((item) => item.id === branch)?.label ?? "Whole family";
}

export function isStoryBranch(value: string): value is StoryBranch {
  return STORY_BRANCHES.some((item) => item.id === value);
}

export async function listStories(): Promise<FamilyStory[]> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORY_STORE, "readonly");
    const req = tx.objectStore(STORY_STORE).getAll();
    req.onsuccess = () => {
      const stories = ((req.result as FamilyStory[]) ?? []).slice();
      stories.sort((a, b) => b.updatedAt - a.updatedAt);
      resolve(stories);
    };
    req.onerror = () => reject(req.error);
  });
}

export async function listStoryPhotos(storyId?: string): Promise<StoredStoryPhoto[]> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORY_PHOTO_STORE, "readonly");
    const store = tx.objectStore(STORY_PHOTO_STORE);
    const req = storyId ? store.index("storyId").getAll(storyId) : store.getAll();
    req.onsuccess = () => {
      const photos = ((req.result as StoredStoryPhoto[]) ?? []).slice();
      photos.sort((a, b) => a.createdAt - b.createdAt);
      resolve(photos);
    };
    req.onerror = () => reject(req.error);
  });
}

export async function putStory(story: FamilyStory): Promise<void> {
  const db = await openDb();
  const tx = db.transaction(STORY_STORE, "readwrite");
  tx.objectStore(STORY_STORE).put(story);
  await txDone(tx);
}

export async function putStoryPhoto(photo: StoredStoryPhoto): Promise<void> {
  const db = await openDb();
  const tx = db.transaction(STORY_PHOTO_STORE, "readwrite");
  tx.objectStore(STORY_PHOTO_STORE).put(photo);
  await txDone(tx);
}

export async function deleteStoryPhoto(id: string): Promise<void> {
  const db = await openDb();
  const tx = db.transaction(STORY_PHOTO_STORE, "readwrite");
  tx.objectStore(STORY_PHOTO_STORE).delete(id);
  await txDone(tx);
}

export async function deleteStory(id: string): Promise<void> {
  const photos = await listStoryPhotos(id);
  const db = await openDb();
  const tx = db.transaction([STORY_STORE, STORY_PHOTO_STORE], "readwrite");
  tx.objectStore(STORY_STORE).delete(id);
  for (const photo of photos) tx.objectStore(STORY_PHOTO_STORE).delete(photo.id);
  await txDone(tx);
}

export async function filesToStoryPhotos(storyId: string, files: File[], caption: string): Promise<StoredStoryPhoto[]> {
  const created: StoredStoryPhoto[] = [];
  for (const file of files) {
    if (!file.type.startsWith("image/")) continue;
    const { blob, mime } = await compressImage(file);
    created.push({
      id: crypto.randomUUID(),
      storyId,
      caption,
      mime,
      blob,
      createdAt: Date.now() + created.length,
    });
  }
  return created;
}

export function storyObjectUrl(photo: StoredStoryPhoto): string {
  return URL.createObjectURL(photo.blob);
}
