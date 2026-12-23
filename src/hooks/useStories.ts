import { useCallback, useEffect, useState } from "react";
import type { FamilyStory, StoredStoryPhoto, StoryBranch } from "../data/types";
import {
  deleteStory,
  deleteStoryPhoto,
  filesToStoryPhotos,
  listStories,
  listStoryPhotos,
  putStory,
  putStoryPhoto,
} from "../lib/stories";

export interface StoryDraft {
  title: string;
  body: string;
  date: string;
  place: string;
  branch: StoryBranch;
  files: File[];
  removePhotoIds: string[];
}

export function useStories() {
  const [stories, setStories] = useState<FamilyStory[]>([]);
  const [photos, setPhotos] = useState<StoredStoryPhoto[]>([]);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");

  const refresh = useCallback(async () => {
    const [nextStories, nextPhotos] = await Promise.all([listStories(), listStoryPhotos()]);
    setStories(nextStories);
    setPhotos(nextPhotos);
    setReady(true);
  }, []);

  useEffect(() => {
    void refresh().catch((err: unknown) => {
      setError(err instanceof Error ? err.message : "Could not load family stories.");
      setReady(true);
    });
  }, [refresh]);

  const photosFor = useCallback(
    (storyId: string) => photos.filter((photo) => photo.storyId === storyId),
    [photos],
  );

  const save = useCallback(
    async (draft: StoryDraft, existing?: FamilyStory) => {
      const title = draft.title.trim();
      const body = draft.body.trim();
      if (!title && !body && draft.files.length === 0 && !(existing && photosFor(existing.id).some((photo) => !draft.removePhotoIds.includes(photo.id)))) {
        throw new Error("Add a title, a story, or at least one photo.");
      }
      const now = Date.now();
      const story: FamilyStory = {
        id: existing?.id ?? crypto.randomUUID(),
        title: title || (body ? body.split("\n")[0].slice(0, 80) : "Family photo"),
        body: draft.body,
        date: draft.date.trim(),
        place: draft.place.trim(),
        branch: draft.branch,
        createdAt: existing?.createdAt ?? now,
        updatedAt: now,
      };
      const createdPhotos = await filesToStoryPhotos(story.id, draft.files, draft.place.trim());
      await putStory(story);
      for (const photo of createdPhotos) await putStoryPhoto(photo);
      for (const id of draft.removePhotoIds) await deleteStoryPhoto(id);
      await refresh();
      return story;
    },
    [photosFor, refresh],
  );

  return {
    ready,
    error,
    stories,
    photos,
    photosFor,
    refresh,
    save,
    remove: async (id: string) => {
      await deleteStory(id);
      await refresh();
    },
  };
}

export type StoryApi = ReturnType<typeof useStories>;
