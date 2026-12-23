import type { FamilyBackupFile, PhotoManifest, StoredPhoto } from "../data/types";
import { blobToDataUrl, compressImage, dataUrlToBlob } from "./compress";
import { openDb, PHOTO_STORE as STORE, txDone } from "./db";
import { isStoryBranch, listStories, listStoryPhotos, putStory, putStoryPhoto } from "./stories";

export async function listLocalPhotos(): Promise<StoredPhoto[]> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, "readonly");
    const req = tx.objectStore(STORE).getAll();
    req.onsuccess = () => resolve((req.result as StoredPhoto[]) ?? []);
    req.onerror = () => reject(req.error);
  });
}

export async function listPersonPhotos(treeId: string, personId: string): Promise<StoredPhoto[]> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, "readonly");
    const req = tx.objectStore(STORE).index("treePerson").getAll([treeId, personId]);
    req.onsuccess = () => resolve((req.result as StoredPhoto[]) ?? []);
    req.onerror = () => reject(req.error);
  });
}

export async function putPhoto(photo: StoredPhoto): Promise<void> {
  const db = await openDb();
  const tx = db.transaction(STORE, "readwrite");
  tx.objectStore(STORE).put(photo);
  await txDone(tx);
}

export async function deletePhoto(id: string): Promise<void> {
  const db = await openDb();
  const tx = db.transaction(STORE, "readwrite");
  tx.objectStore(STORE).delete(id);
  await txDone(tx);
}

export async function addUploadedPhotos(
  treeId: string,
  personId: string,
  files: File[],
  caption: string,
  year: string,
): Promise<StoredPhoto[]> {
  const existing = await listPersonPhotos(treeId, personId);
  const created: StoredPhoto[] = [];
  for (const file of files) {
    if (!file.type.startsWith("image/")) continue;
    const { blob, mime } = await compressImage(file);
    const photo: StoredPhoto = {
      id: crypto.randomUUID(),
      treeId,
      personId,
      caption,
      year,
      isPrimary: existing.length === 0 && created.length === 0,
      mime,
      blob,
      createdAt: Date.now(),
      source: "local",
    };
    await putPhoto(photo);
    created.push(photo);
  }
  return created;
}

export async function setPrimaryPhoto(treeId: string, personId: string, photoId: string): Promise<void> {
  const photos = await listPersonPhotos(treeId, personId);
  for (const photo of photos) {
    const next = { ...photo, isPrimary: photo.id === photoId };
    await putPhoto(next);
  }
}

export async function updatePhotoMeta(id: string, caption: string, year: string): Promise<void> {
  const db = await openDb();
  const photo = await new Promise<StoredPhoto | undefined>((resolve, reject) => {
    const tx = db.transaction(STORE, "readonly");
    const req = tx.objectStore(STORE).get(id);
    req.onsuccess = () => resolve(req.result as StoredPhoto | undefined);
    req.onerror = () => reject(req.error);
  });
  if (!photo) return;
  await putPhoto({ ...photo, caption, year });
}

export async function exportPhotoBackup(): Promise<FamilyBackupFile> {
  const photos = await listLocalPhotos();
  const records = [];
  for (const photo of photos) {
    records.push({
      id: photo.id,
      treeId: photo.treeId,
      personId: photo.personId,
      caption: photo.caption,
      year: photo.year,
      isPrimary: photo.isPrimary,
      mime: photo.mime,
      createdAt: photo.createdAt,
      dataUrl: await blobToDataUrl(photo.blob),
    });
  }
  const stories = await listStories();
  const storyPhotos = await listStoryPhotos();
  const storyPhotoRecords = [];
  for (const photo of storyPhotos) {
    storyPhotoRecords.push({
      id: photo.id,
      storyId: photo.storyId,
      caption: photo.caption,
      mime: photo.mime,
      createdAt: photo.createdAt,
      dataUrl: await blobToDataUrl(photo.blob),
    });
  }
  return {
    version: 2,
    exportedAt: new Date().toISOString(),
    photos: records,
    stories: stories.map((story) => ({
      id: story.id,
      title: story.title,
      body: story.body,
      date: story.date,
      place: story.place,
      branch: story.branch,
      createdAt: story.createdAt,
      updatedAt: story.updatedAt,
    })),
    storyPhotos: storyPhotoRecords,
  };
}

export async function importPhotoBackup(file: File): Promise<{ photos: number; stories: number; storyPhotos: number }> {
  const parsed = JSON.parse(await file.text()) as FamilyBackupFile;
  if ((parsed.version !== 1 && parsed.version !== 2) || !Array.isArray(parsed.photos)) {
    throw new Error("Unrecognized backup file");
  }
  let photos = 0;
  for (const record of parsed.photos) {
    const blob = await dataUrlToBlob(record.dataUrl);
    await putPhoto({
      id: record.id,
      treeId: record.treeId,
      personId: record.personId,
      caption: record.caption ?? "",
      year: record.year ?? "",
      isPrimary: Boolean(record.isPrimary),
      mime: record.mime || blob.type || "image/jpeg",
      blob,
      createdAt: record.createdAt || Date.now(),
      source: "local",
    });
    photos += 1;
  }

  let stories = 0;
  let storyPhotos = 0;
  if (parsed.version === 2) {
    for (const record of parsed.stories ?? []) {
      await putStory({
        id: record.id,
        title: record.title ?? "",
        body: record.body ?? "",
        date: record.date ?? "",
        place: record.place ?? "",
        branch: isStoryBranch(record.branch) ? record.branch : "family",
        createdAt: record.createdAt || Date.now(),
        updatedAt: record.updatedAt || Date.now(),
      });
      stories += 1;
    }
    for (const record of parsed.storyPhotos ?? []) {
      const blob = await dataUrlToBlob(record.dataUrl);
      await putStoryPhoto({
        id: record.id,
        storyId: record.storyId,
        caption: record.caption ?? "",
        mime: record.mime || blob.type || "image/jpeg",
        blob,
        createdAt: record.createdAt || Date.now(),
      });
      storyPhotos += 1;
    }
  }

  return { photos, stories, storyPhotos };
}

export async function loadBundledPhotos(): Promise<StoredPhoto[]> {
  const url = `${import.meta.env.BASE_URL}photos/manifest.json`;
  try {
    const res = await fetch(url);
    if (!res.ok) return [];
    const manifest = (await res.json()) as PhotoManifest;
    const photos: StoredPhoto[] = [];
    for (const entry of manifest.photos ?? []) {
      const fileUrl = `${import.meta.env.BASE_URL}photos/${entry.file}`;
      const fileRes = await fetch(fileUrl);
      if (!fileRes.ok) continue;
      const blob = await fileRes.blob();
      photos.push({
        id: `bundled:${entry.treeId}:${entry.personId}:${entry.file}`,
        treeId: entry.treeId,
        personId: entry.personId,
        caption: entry.caption ?? "",
        year: entry.year ?? "",
        isPrimary: Boolean(entry.primary),
        mime: blob.type || "image/jpeg",
        blob,
        createdAt: 0,
        source: "bundled",
        bundledUrl: fileUrl,
      });
    }
    return photos;
  } catch {
    return [];
  }
}

export function photoObjectUrl(photo: StoredPhoto): string {
  return photo.bundledUrl ?? URL.createObjectURL(photo.blob);
}
