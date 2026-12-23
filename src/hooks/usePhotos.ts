import { useCallback, useEffect, useMemo, useState } from "react";
import type { StoredPhoto } from "../data/types";
import {
  addUploadedPhotos,
  deletePhoto,
  exportPhotoBackup,
  importPhotoBackup,
  listLocalPhotos,
  loadBundledPhotos,
  photoObjectUrl,
  setPrimaryPhoto,
  updatePhotoMeta,
} from "../lib/photos";

export function usePhotos() {
  const [local, setLocal] = useState<StoredPhoto[]>([]);
  const [bundled, setBundled] = useState<StoredPhoto[]>([]);
  const [ready, setReady] = useState(false);

  const refresh = useCallback(async () => {
    const [nextLocal, nextBundled] = await Promise.all([listLocalPhotos(), loadBundledPhotos()]);
    setLocal(nextLocal);
    setBundled(nextBundled);
    setReady(true);
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const photos = useMemo(() => [...bundled, ...local], [bundled, local]);

  const photosFor = useCallback(
    (treeId: string, personId: string) =>
      photos
        .filter((p) => p.treeId === treeId && p.personId === personId)
        .sort((a, b) => Number(b.isPrimary) - Number(a.isPrimary) || a.createdAt - b.createdAt),
    [photos],
  );

  const portraitFor = useCallback(
    (treeId: string, personId: string) => {
      const list = photosFor(treeId, personId);
      return list.find((p) => p.isPrimary) ?? list[0];
    },
    [photosFor],
  );

  const portraitUrl = useCallback(
    (treeId: string, personId: string) => {
      const photo = portraitFor(treeId, personId);
      return photo ? photoObjectUrl(photo) : undefined;
    },
    [portraitFor],
  );

  return {
    ready,
    photos,
    photosFor,
    portraitFor,
    portraitUrl,
    refresh,
    upload: async (treeId: string, personId: string, files: File[], caption: string, year: string) => {
      await addUploadedPhotos(treeId, personId, files, caption, year);
      await refresh();
    },
    remove: async (photo: StoredPhoto) => {
      if (photo.source === "bundled") return;
      await deletePhoto(photo.id);
      await refresh();
    },
    setPrimary: async (treeId: string, personId: string, photoId: string) => {
      await setPrimaryPhoto(treeId, personId, photoId);
      await refresh();
    },
    updateMeta: async (id: string, caption: string, year: string) => {
      await updatePhotoMeta(id, caption, year);
      await refresh();
    },
    exportBackup: exportPhotoBackup,
    importBackup: async (file: File) => {
      const result = await importPhotoBackup(file);
      await refresh();
      return result;
    },
  };
}

export type PhotoApi = ReturnType<typeof usePhotos>;
