import { useMemo, useRef, useState } from "react";
import type { FamilyTreeDataset, Person, StoredPhoto } from "../data/types";
import type { PhotoApi } from "../hooks/usePhotos";
import { photoObjectUrl } from "../lib/photos";

type Tab = "story" | "family" | "sources" | "notes" | "photos";

export function PersonPanel({
  tree,
  person,
  photos,
  onOpenPerson,
}: {
  tree: FamilyTreeDataset;
  person: Person;
  photos: PhotoApi;
  onOpenPerson: (id: string) => void;
}) {
  const [tab, setTab] = useState<Tab>("story");
  const people = useMemo(() => new Map(tree.people.map((p) => [p.id, p])), [tree.people]);
  const places = useMemo(() => new Map(tree.places.map((p) => [p.id, p])), [tree.places]);
  const sources = useMemo(() => new Map(tree.sources.map((s) => [s.id, s])), [tree.sources]);
  const branch = tree.meta.branches.find((b) => b.id === person.branch);
  const portrait = photos.portraitFor(tree.meta.id, person.id);

  const link = (id: string) => {
    const p = people.get(id);
    if (!p) return null;
    return (
      <button key={id} className="block text-left underline decoration-[#d9cfc0] underline-offset-2" onClick={() => onOpenPerson(id)}>
        {p.name} <span className="text-[#5d6b78]">{p.lifespan}</span>
      </button>
    );
  };

  return (
    <aside className="rounded-3xl border border-[#d9cfc0] bg-[#fffdf8] p-4 shadow-sm">
      <div className="flex items-start gap-3">
        <div className="h-16 w-16 overflow-hidden rounded-2xl border border-[#d9cfc0] bg-[#f6f1e8]">
          {portrait ? (
            <img src={photoObjectUrl(portrait)} alt="" className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full items-center justify-center text-lg text-[#5d6b78]">{person.short.slice(0, 1)}</div>
          )}
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: branch?.color ?? "#6b7f5e" }} />
            <h2 className="text-xl text-[#2c3e50]">{person.name}</h2>
          </div>
          <p className="text-sm text-[#5d6b78]">
            {person.lifespan}
            {branch ? ` · ${branch.label}` : ""}
          </p>
        </div>
      </div>

      <div className="sans mt-4 flex flex-wrap gap-1">
        {(["story", "family", "sources", "notes", "photos"] as Tab[]).map((id) => (
          <button
            key={id}
            className={`rounded-full px-3 py-1 text-sm capitalize ${tab === id ? "bg-[#2c3e50] text-white" : "bg-[#f6f1e8]"}`}
            onClick={() => setTab(id)}
          >
            {id}
          </button>
        ))}
      </div>

      <div className="mt-4 space-y-3 leading-7">
        {tab === "story" && (
          <>
            {person.born ? (
              <p>
                <span className="text-[#5d6b78]">Born: </span>
                {person.born}
              </p>
            ) : null}
            {person.died ? (
              <p>
                <span className="text-[#5d6b78]">Died: </span>
                {person.died}
              </p>
            ) : null}
            {person.places.length ? (
              <p>
                <span className="text-[#5d6b78]">Places: </span>
                {person.places.map((id) => places.get(id)?.name).filter(Boolean).join("; ")}
              </p>
            ) : null}
            <p>{person.story}</p>
          </>
        )}
        {tab === "family" && (
          <div className="space-y-2">
            {person.parents?.length ? (
              <>
                <p className="text-sm text-[#5d6b78]">Parents</p>
                {person.parents.map(link)}
              </>
            ) : null}
            {person.spouse ? (
              <>
                <p className="text-sm text-[#5d6b78]">Spouse</p>
                {link(person.spouse)}
              </>
            ) : null}
            {person.children?.length ? (
              <>
                <p className="text-sm text-[#5d6b78]">Children</p>
                {person.children.map(link)}
              </>
            ) : null}
            {person.siblings?.length ? (
              <>
                <p className="text-sm text-[#5d6b78]">Siblings</p>
                {person.siblings.map(link)}
              </>
            ) : null}
          </div>
        )}
        {tab === "sources" && (
          <div className="space-y-2">
            {person.sources.map((id) => {
              const src = sources.get(id);
              if (!src) return null;
              return (
                <div key={id} className="rounded-2xl border border-[#d9cfc0] p-3">
                  <p className="font-semibold">{src.title}</p>
                  <p className="text-sm text-[#5d6b78]">
                    {src.repo} · {src.date}
                  </p>
                  {src.href ? (
                    <a className="text-sm text-[#3f5e78] underline" href={src.href} target="_blank" rel="noreferrer">
                      Open the record
                    </a>
                  ) : null}
                </div>
              );
            })}
          </div>
        )}
        {tab === "notes" &&
          (person.notes?.length ? (
            person.notes.map((note) => <p key={note}>{note}</p>)
          ) : (
            <p className="text-[#5d6b78]">No conflicting records or open questions are noted for this person.</p>
          ))}
        {tab === "photos" && <PhotoSection treeId={tree.meta.id} personId={person.id} photos={photos} />}
      </div>
    </aside>
  );
}

function PhotoSection({ treeId, personId, photos }: { treeId: string; personId: string; photos: PhotoApi }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [caption, setCaption] = useState("");
  const [year, setYear] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const [lightbox, setLightbox] = useState<StoredPhoto | null>(null);
  const list = photos.photosFor(treeId, personId);

  const handleFiles = async (files: FileList | File[]) => {
    const images = Array.from(files).filter((f) => f.type.startsWith("image/"));
    if (!images.length) return;
    await photos.upload(treeId, personId, images, caption, year);
    setCaption("");
    setYear("");
  };

  return (
    <div>
      <div className="grid gap-2 sm:grid-cols-2">
        <input
          className="sans rounded-xl border border-[#d9cfc0] bg-white px-3 py-2 text-sm"
          placeholder="Optional caption"
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
        />
        <input
          className="sans rounded-xl border border-[#d9cfc0] bg-white px-3 py-2 text-sm"
          placeholder="Optional year"
          value={year}
          onChange={(e) => setYear(e.target.value)}
        />
      </div>
      <div
        className={`mt-3 rounded-2xl border-2 border-dashed p-4 text-center ${dragOver ? "border-[#a8763e] bg-[#f6f1e8]" : "border-[#d9cfc0]"}`}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          void handleFiles(e.dataTransfer.files);
        }}
      >
        <p className="text-sm text-[#5d6b78]">Drag photos here, or choose files. Images are compressed and stored in this browser.</p>
        <button className="sans mt-3 rounded-full bg-[#2c3e50] px-4 py-2 text-sm text-white" onClick={() => inputRef.current?.click()}>
          Upload photos
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => {
            if (e.target.files) void handleFiles(e.target.files);
            e.target.value = "";
          }}
        />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        {list.map((photo) => (
          <figure key={photo.id} className="overflow-hidden rounded-2xl border border-[#d9cfc0] bg-white">
            <button className="block w-full" onClick={() => setLightbox(photo)}>
              <img src={photoObjectUrl(photo)} alt={photo.caption || "Family photo"} className="h-28 w-full object-cover" />
            </button>
            <figcaption className="sans space-y-1 p-2 text-xs">
              <p>{photo.caption || "Untitled"} {photo.year ? `· ${photo.year}` : ""}</p>
              {photo.isPrimary ? <p className="text-[#a8763e]">Primary portrait</p> : null}
              {photo.source === "bundled" ? <p className="text-[#5d6b78]">From the repository</p> : null}
            </figcaption>
          </figure>
        ))}
      </div>
      {!list.length ? <p className="mt-3 text-sm text-[#5d6b78]">No photos yet for this person.</p> : null}

      {lightbox ? (
        <Lightbox
          photo={lightbox}
          onClose={() => setLightbox(null)}
          onSave={async (nextCaption, nextYear) => {
            if (lightbox.source === "local") await photos.updateMeta(lightbox.id, nextCaption, nextYear);
            setLightbox(null);
          }}
          onPrimary={async () => {
            if (lightbox.source === "local") await photos.setPrimary(treeId, personId, lightbox.id);
            setLightbox(null);
          }}
          onDelete={async () => {
            await photos.remove(lightbox);
            setLightbox(null);
          }}
        />
      ) : null}
    </div>
  );
}

function Lightbox({
  photo,
  onClose,
  onSave,
  onPrimary,
  onDelete,
}: {
  photo: StoredPhoto;
  onClose: () => void;
  onSave: (caption: string, year: string) => Promise<void>;
  onPrimary: () => Promise<void>;
  onDelete: () => Promise<void>;
}) {
  const [caption, setCaption] = useState(photo.caption);
  const [year, setYear] = useState(photo.year);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" onClick={onClose}>
      <div className="max-h-[90vh] w-full max-w-3xl overflow-auto rounded-3xl bg-[#fffdf8] p-4" onClick={(e) => e.stopPropagation()}>
        <img src={photoObjectUrl(photo)} alt={photo.caption || "Family photo"} className="max-h-[60vh] w-full rounded-2xl object-contain" />
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <input className="sans rounded-xl border border-[#d9cfc0] px-3 py-2 text-sm" value={caption} onChange={(e) => setCaption(e.target.value)} disabled={photo.source === "bundled"} />
          <input className="sans rounded-xl border border-[#d9cfc0] px-3 py-2 text-sm" value={year} onChange={(e) => setYear(e.target.value)} disabled={photo.source === "bundled"} />
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {photo.source === "local" ? (
            <>
              <button className="sans rounded-full bg-[#2c3e50] px-3 py-1.5 text-sm text-white" onClick={() => void onSave(caption, year)}>
                Save caption
              </button>
              <button className="sans rounded-full border border-[#d9cfc0] px-3 py-1.5 text-sm" onClick={() => void onPrimary()}>
                Set as portrait
              </button>
              <button className="sans rounded-full border border-red-200 px-3 py-1.5 text-sm text-red-700" onClick={() => void onDelete()}>
                Delete
              </button>
            </>
          ) : (
            <p className="sans text-sm text-[#5d6b78]">This photo is bundled with the site. Replace it in public/photos/ to change it for every visitor.</p>
          )}
          <button className="sans rounded-full px-3 py-1.5 text-sm" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
