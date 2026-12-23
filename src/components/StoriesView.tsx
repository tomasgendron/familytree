import { useEffect, useMemo, useRef, useState } from "react";
import type { FamilyStory, StoredStoryPhoto, StoryBranch } from "../data/types";
import type { StoryApi, StoryDraft } from "../hooks/useStories";
import { STORY_BRANCHES, storyBranchLabel, storyObjectUrl } from "../lib/stories";

const EMPTY_DRAFT: StoryDraft = {
  title: "",
  body: "",
  date: "",
  place: "",
  branch: "family",
  files: [],
  removePhotoIds: [],
};

export function StoriesView({ stories }: { stories: StoryApi }) {
  const [branch, setBranch] = useState<"all" | StoryBranch>("all");
  const [editing, setEditing] = useState<FamilyStory | "new" | null>(null);
  const [viewing, setViewing] = useState<FamilyStory | null>(null);
  const [pendingDelete, setPendingDelete] = useState<FamilyStory | null>(null);
  const [lightbox, setLightbox] = useState<StoredStoryPhoto | null>(null);

  const shown = useMemo(
    () => stories.stories.filter((story) => branch === "all" || story.branch === branch),
    [stories.stories, branch],
  );

  if (!stories.ready) {
    return <p className="text-[#5d6b78]">Loading family stories…</p>;
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="sans text-xs uppercase tracking-[0.2em] text-[#a8763e]">Family Stories</p>
          <h2 className="mt-1 text-3xl text-[#2c3e50]">Stories and photos for the whole family</h2>
          <p className="mt-2 max-w-3xl leading-7 text-[#5d6b78]">
            Add a written story, photos, or both. These items are not tied to one person. They are saved in this browser on this device. Use Family Backup to move them to another device.
          </p>
        </div>
        <button className="sans rounded-full bg-[#2c3e50] px-4 py-2 text-sm text-white" onClick={() => setEditing("new")}>
          Add a story
        </button>
      </div>

      {stories.error ? <p className="rounded-2xl border border-red-200 bg-white p-3 text-sm text-red-700">{stories.error}</p> : null}

      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter stories by branch">
        <button
          className={`sans rounded-full px-3 py-1 text-sm ${branch === "all" ? "bg-[#2c3e50] text-white" : "border border-[#d9cfc0] bg-[#fffdf8]"}`}
          onClick={() => setBranch("all")}
        >
          All
        </button>
        {STORY_BRANCHES.map((item) => (
          <button
            key={item.id}
            className={`sans rounded-full px-3 py-1 text-sm ${branch === item.id ? "bg-[#2c3e50] text-white" : "border border-[#d9cfc0] bg-[#fffdf8]"}`}
            onClick={() => setBranch(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {stories.stories.length === 0 ? (
        <div className="rounded-3xl border border-[#d9cfc0] bg-[#fffdf8] p-8 text-center">
          <h3 className="text-2xl text-[#2c3e50]">No family stories yet</h3>
          <p className="mx-auto mt-2 max-w-xl leading-7 text-[#5d6b78]">
            Start with a memory, a letter, or a photo that belongs to the family rather than one person.
          </p>
          <button className="sans mt-5 rounded-full bg-[#2c3e50] px-5 py-2.5 text-sm text-white" onClick={() => setEditing("new")}>
            Add a story
          </button>
        </div>
      ) : shown.length === 0 ? (
        <p className="rounded-3xl border border-[#d9cfc0] bg-[#fffdf8] p-6 text-[#5d6b78]">No stories match this branch. Choose All to see every family story.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {shown.map((story) => {
            const photos = stories.photosFor(story.id);
            return (
              <article key={story.id} className="rounded-3xl border border-[#d9cfc0] bg-[#fffdf8] p-5">
                <p className="sans text-xs text-[#5d6b78]">
                  {storyBranchLabel(story.branch)}
                  {story.date ? ` · ${story.date}` : ""}
                  {story.place ? ` · ${story.place}` : ""}
                </p>
                <h3 className="mt-1 text-xl text-[#2c3e50]">{story.title}</h3>
                {photos[0] ? (
                  <button className="mt-3 block w-full overflow-hidden rounded-2xl" onClick={() => setLightbox(photos[0])}>
                    <StoryImage photo={photos[0]} className="h-40 w-full object-cover" />
                  </button>
                ) : null}
                {story.body ? <p className="mt-3 line-clamp-4 whitespace-pre-wrap leading-7">{story.body}</p> : null}
                <div className="mt-4 flex flex-wrap gap-2">
                  <button className="sans rounded-full bg-[#2c3e50] px-3 py-1.5 text-sm text-white" onClick={() => setViewing(story)}>
                    Open
                  </button>
                  <button className="sans rounded-full border border-[#d9cfc0] px-3 py-1.5 text-sm" onClick={() => setEditing(story)}>
                    Edit
                  </button>
                  <button className="sans rounded-full border border-red-200 px-3 py-1.5 text-sm text-red-700" onClick={() => setPendingDelete(story)}>
                    Delete
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {editing ? (
        <StoryForm
          story={editing === "new" ? undefined : editing}
          existingPhotos={editing === "new" ? [] : stories.photosFor(editing.id)}
          onCancel={() => setEditing(null)}
          onSave={async (draft) => {
            const saved = await stories.save(draft, editing === "new" ? undefined : editing);
            setEditing(null);
            setViewing(saved);
          }}
        />
      ) : null}

      {viewing ? (
        <StoryDetail
          story={viewing}
          photos={stories.photosFor(viewing.id)}
          onClose={() => setViewing(null)}
          onEdit={() => {
            setEditing(viewing);
            setViewing(null);
          }}
          onDelete={() => {
            setPendingDelete(viewing);
            setViewing(null);
          }}
          onOpenPhoto={setLightbox}
        />
      ) : null}

      {pendingDelete ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={() => setPendingDelete(null)}>
          <div className="w-full max-w-md rounded-3xl bg-[#fffdf8] p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-2xl text-[#2c3e50]">Delete this story?</h3>
            <p className="mt-2 leading-7 text-[#5d6b78]">
              “{pendingDelete.title}” and its photos will be removed from this browser. This cannot be undone.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <button
                className="sans rounded-full bg-red-700 px-4 py-2 text-sm text-white"
                onClick={() => {
                  void stories.remove(pendingDelete.id).then(() => setPendingDelete(null));
                }}
              >
                Delete story
              </button>
              <button className="sans rounded-full border border-[#d9cfc0] px-4 py-2 text-sm" onClick={() => setPendingDelete(null)}>
                Keep it
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {lightbox ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" onClick={() => setLightbox(null)}>
          <div className="max-h-[90vh] w-full max-w-3xl overflow-auto rounded-3xl bg-[#fffdf8] p-4" onClick={(e) => e.stopPropagation()}>
            <StoryImage photo={lightbox} className="max-h-[70vh] w-full rounded-2xl object-contain" />
            {lightbox.caption ? <p className="mt-3 text-sm text-[#5d6b78]">{lightbox.caption}</p> : null}
            <button className="sans mt-3 rounded-full px-3 py-1.5 text-sm" onClick={() => setLightbox(null)}>
              Close
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}

function StoryImage({ photo, className }: { photo: StoredStoryPhoto; className: string }) {
  const [url, setUrl] = useState("");
  useEffect(() => {
    const next = storyObjectUrl(photo);
    setUrl(next);
    return () => URL.revokeObjectURL(next);
  }, [photo]);
  if (!url) return null;
  return <img src={url} alt={photo.caption || "Family story photo"} className={className} />;
}

function StoryDetail({
  story,
  photos,
  onClose,
  onEdit,
  onDelete,
  onOpenPhoto,
}: {
  story: FamilyStory;
  photos: StoredStoryPhoto[];
  onClose: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onOpenPhoto: (photo: StoredStoryPhoto) => void;
}) {
  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center bg-black/40 p-0 sm:items-center sm:p-4" onClick={onClose}>
      <div className="max-h-[92vh] w-full max-w-3xl overflow-auto rounded-t-3xl bg-[#fffdf8] p-5 shadow-xl sm:rounded-3xl" onClick={(e) => e.stopPropagation()}>
        <p className="sans text-xs text-[#5d6b78]">
          {storyBranchLabel(story.branch)}
          {story.date ? ` · ${story.date}` : ""}
          {story.place ? ` · ${story.place}` : ""}
        </p>
        <h3 className="mt-1 text-2xl text-[#2c3e50]">{story.title}</h3>
        {story.body ? <p className="mt-4 whitespace-pre-wrap leading-7">{story.body}</p> : null}
        {photos.length ? (
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {photos.map((photo) => (
              <button key={photo.id} className="overflow-hidden rounded-2xl border border-[#d9cfc0]" onClick={() => onOpenPhoto(photo)}>
                <StoryImage photo={photo} className="h-32 w-full object-cover" />
              </button>
            ))}
          </div>
        ) : null}
        <div className="mt-5 flex flex-wrap gap-2">
          <button className="sans rounded-full border border-[#d9cfc0] px-3 py-1.5 text-sm" onClick={onEdit}>
            Edit
          </button>
          <button className="sans rounded-full border border-red-200 px-3 py-1.5 text-sm text-red-700" onClick={onDelete}>
            Delete
          </button>
          <button className="sans rounded-full px-3 py-1.5 text-sm" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

function StoryForm({
  story,
  existingPhotos,
  onCancel,
  onSave,
}: {
  story?: FamilyStory;
  existingPhotos: StoredStoryPhoto[];
  onCancel: () => void;
  onSave: (draft: StoryDraft) => Promise<void>;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [draft, setDraft] = useState<StoryDraft>({
    ...EMPTY_DRAFT,
    title: story?.title ?? "",
    body: story?.body ?? "",
    date: story?.date ?? "",
    place: story?.place ?? "",
    branch: story?.branch ?? "family",
  });
  const [previews, setPreviews] = useState<{ file: File; url: string }[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const next = draft.files.map((file) => ({ file, url: URL.createObjectURL(file) }));
    setPreviews(next);
    return () => next.forEach((item) => URL.revokeObjectURL(item.url));
  }, [draft.files]);

  const keptPhotos = existingPhotos.filter((photo) => !draft.removePhotoIds.includes(photo.id));

  const submit = async () => {
    setSaving(true);
    setError("");
    try {
      await onSave(draft);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save this story. Your text is still here.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center bg-black/40 p-0 sm:items-center sm:p-4" onClick={onCancel}>
      <div className="max-h-[94vh] w-full max-w-2xl overflow-auto rounded-t-3xl bg-[#fffdf8] p-5 shadow-xl sm:rounded-3xl" onClick={(e) => e.stopPropagation()}>
        <h3 className="text-2xl text-[#2c3e50]">{story ? "Edit story" : "Add a story"}</h3>
        <p className="mt-1 text-sm text-[#5d6b78]">A person is not required. Text, photos, or both are fine.</p>
        <div className="mt-4 grid gap-3">
          <label className="grid gap-1">
            <span className="sans text-sm text-[#5d6b78]">Title</span>
            <input
              className="sans rounded-xl border border-[#d9cfc0] bg-white px-3 py-2"
              value={draft.title}
              onChange={(e) => setDraft((current) => ({ ...current, title: e.target.value }))}
            />
          </label>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="grid gap-1">
              <span className="sans text-sm text-[#5d6b78]">Date or year</span>
              <input
                className="sans rounded-xl border border-[#d9cfc0] bg-white px-3 py-2"
                value={draft.date}
                onChange={(e) => setDraft((current) => ({ ...current, date: e.target.value }))}
                placeholder="Optional"
              />
            </label>
            <label className="grid gap-1">
              <span className="sans text-sm text-[#5d6b78]">Place or caption</span>
              <input
                className="sans rounded-xl border border-[#d9cfc0] bg-white px-3 py-2"
                value={draft.place}
                onChange={(e) => setDraft((current) => ({ ...current, place: e.target.value }))}
                placeholder="Optional"
              />
            </label>
          </div>
          <label className="grid gap-1">
            <span className="sans text-sm text-[#5d6b78]">Branch</span>
            <select
              className="sans rounded-xl border border-[#d9cfc0] bg-white px-3 py-2"
              value={draft.branch}
              onChange={(e) => setDraft((current) => ({ ...current, branch: e.target.value as StoryBranch }))}
            >
              {STORY_BRANCHES.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-1">
            <span className="sans text-sm text-[#5d6b78]">Story</span>
            <textarea
              className="min-h-36 rounded-xl border border-[#d9cfc0] bg-white px-3 py-2 leading-7"
              value={draft.body}
              onChange={(e) => setDraft((current) => ({ ...current, body: e.target.value }))}
              placeholder="Optional if you are adding photos"
            />
          </label>
          <div>
            <p className="sans text-sm text-[#5d6b78]">Photos</p>
            <p className="mt-1 text-sm text-[#5d6b78]">Choose from the photo library or take a picture. Optional if you are writing a story.</p>
            <button className="sans mt-2 rounded-full border border-[#d9cfc0] px-4 py-2 text-sm" onClick={() => inputRef.current?.click()}>
              Add photos
            </button>
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => {
                const files = Array.from(e.target.files ?? []).filter((file) => file.type.startsWith("image/"));
                if (files.length) setDraft((current) => ({ ...current, files: [...current.files, ...files] }));
                e.target.value = "";
              }}
            />
            {keptPhotos.length || previews.length ? (
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {keptPhotos.map((photo) => (
                  <figure key={photo.id} className="overflow-hidden rounded-2xl border border-[#d9cfc0]">
                    <StoryImage photo={photo} className="h-24 w-full object-cover" />
                    <button
                      className="sans w-full px-2 py-1 text-xs text-red-700"
                      onClick={() => setDraft((current) => ({ ...current, removePhotoIds: [...current.removePhotoIds, photo.id] }))}
                    >
                      Remove
                    </button>
                  </figure>
                ))}
                {previews.map((item) => (
                  <figure key={item.url} className="overflow-hidden rounded-2xl border border-[#d9cfc0]">
                    <img src={item.url} alt="" className="h-24 w-full object-cover" />
                    <button
                      className="sans w-full px-2 py-1 text-xs text-red-700"
                      onClick={() => setDraft((current) => ({ ...current, files: current.files.filter((file) => file !== item.file) }))}
                    >
                      Remove
                    </button>
                  </figure>
                ))}
              </div>
            ) : null}
          </div>
        </div>
        {error ? <p className="sans mt-3 text-sm text-red-700">{error}</p> : null}
        <div className="mt-5 flex flex-wrap gap-2">
          <button className="sans rounded-full bg-[#2c3e50] px-4 py-2 text-sm text-white disabled:opacity-60" disabled={saving} onClick={() => void submit()}>
            {saving ? "Saving…" : "Save story"}
          </button>
          <button className="sans rounded-full border border-[#d9cfc0] px-4 py-2 text-sm" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
