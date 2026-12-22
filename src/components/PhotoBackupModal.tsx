import { useRef, useState } from "react";
import type { PhotoApi } from "../hooks/usePhotos";

export function PhotoBackupModal({ photos, onClose }: { photos: PhotoApi; onClose: () => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState("");

  const download = async () => {
    const backup = await photos.exportBackup();
    const blob = new Blob([JSON.stringify(backup)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `familytree-photos-${backup.exportedAt.slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setMessage(`Exported ${backup.photos.length} photo${backup.photos.length === 1 ? "" : "s"}.`);
  };

  const onImport = async (file: File | undefined) => {
    if (!file) return;
    try {
      const count = await photos.importBackup(file);
      setMessage(`Imported ${count} photo${count === 1 ? "" : "s"}.`);
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Import failed");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={onClose}>
      <div className="w-full max-w-lg rounded-3xl bg-[#fffdf8] p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
        <h2 className="text-2xl text-[#2c3e50]">Photos Backup</h2>
        <p className="mt-2 leading-7 text-[#5d6b78]">
          Export locally stored photos and metadata as a JSON file, or import a backup from another browser or device.
          Repo-bundled photos in <code>public/photos/</code> are not included because they already travel with the site.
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
        {message ? <p className="sans mt-4 text-sm text-[#3f5e78]">{message}</p> : null}
      </div>
    </div>
  );
}
