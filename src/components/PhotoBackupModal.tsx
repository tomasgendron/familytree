import { useRef, useState } from "react";
import type { PhotoApi } from "../hooks/usePhotos";
import type { StoryApi } from "../hooks/useStories";

export function PhotoBackupModal({
  photos,
  stories,
  onClose,
}: {
  photos: PhotoApi;
  stories: StoryApi;
  onClose: () => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState("");
  const [failed, setFailed] = useState(false);

  const download = async () => {
    try {
      const backup = await photos.exportBackup();
      const blob = new Blob([JSON.stringify(backup)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `familytree-backup-${backup.exportedAt.slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      const storyCount = backup.stories?.length ?? 0;
      setFailed(false);
      setMessage(
        `Exported ${backup.photos.length} person photo${backup.photos.length === 1 ? "" : "s"} and ${storyCount} famil${storyCount === 1 ? "y story" : "y stories"}.`,
      );
    } catch (err) {
      setFailed(true);
      setMessage(err instanceof Error ? err.message : "Export failed");
    }
  };

  const onImport = async (file: File | undefined) => {
    if (!file) return;
    try {
      const result = await photos.importBackup(file);
      await stories.refresh();
      setFailed(false);
      setMessage(
        `Imported ${result.photos} person photo${result.photos === 1 ? "" : "s"} and ${result.stories} famil${result.stories === 1 ? "y story" : "y stories"}.`,
      );
    } catch (err) {
      setFailed(true);
      setMessage(err instanceof Error ? err.message : "Import failed");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={onClose}>
      <div className="w-full max-w-lg rounded-3xl bg-[#fffdf8] p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
        <h2 className="text-2xl text-[#2c3e50]">Family Backup</h2>
        <p className="mt-2 leading-7 text-[#5d6b78]">
          Export person photos, family stories, and story photos as a JSON file, or import a backup from another browser or device.
          Older photo-only backups still import. Repo-bundled photos in <code>public/photos/</code> are not included because they already travel with the site.
        </p>
        <p className="mt-2 text-sm leading-6 text-[#5d6b78]">
          Items are saved in this browser on this device. The backup file is how you move them to another device.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <button className="sans rounded-full bg-[#2c3e50] px-4 py-2 text-sm text-white" onClick={() => void download()}>
            Export backup
          </button>
          <button className="sans rounded-full border border-[#d9cfc0] px-4 py-2 text-sm" onClick={() => inputRef.current?.click()}>
            Import backup
          </button>
          <button className="sans rounded-full px-4 py-2 text-sm text-[#5d6b78]" onClick={onClose}>
            Close
          </button>
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="application/json"
          className="hidden"
          onChange={(e) => void onImport(e.target.files?.[0])}
        />
        {message ? <p className={`sans mt-4 text-sm ${failed ? "text-red-700" : "text-[#3f5e78]"}`}>{message}</p> : null}
      </div>
    </div>
  );
}
