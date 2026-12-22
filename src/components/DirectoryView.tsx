import { useMemo, useState } from "react";
import type { FamilyTreeDataset } from "../data/types";
import type { PhotoApi } from "../hooks/usePhotos";
import { photoObjectUrl } from "../lib/photos";
import { PersonPanel } from "./PersonPanel";

function genLabel(gen: number): string {
  if (gen < 0) return "Children";
  if (gen === 0) return "Anchor generation";
  if (gen === 1) return "Parents";
  if (gen === 2) return "Grandparents";
  return `${gen} generations back`;
}

export function DirectoryView({
  tree,
  selectedId,
  onSelect,
  photos,
}: {
  tree: FamilyTreeDataset;
  selectedId: string;
  onSelect: (id: string) => void;
  photos: PhotoApi;
}) {
  const [query, setQuery] = useState("");
  const [branch, setBranch] = useState("all");
  const [generation, setGeneration] = useState("all");
  const selected = tree.people.find((p) => p.id === selectedId) ?? tree.people[0];
  const generations = useMemo(() => [...new Set(tree.people.map((p) => p.gen))].sort((a, b) => a - b), [tree.people]);

  const filtered = tree.people.filter((p) => {
    const q = query.trim().toLowerCase();
    const matchesQuery = !q || `${p.name} ${p.lifespan} ${p.story} ${p.born ?? ""} ${p.died ?? ""}`.toLowerCase().includes(q);
    const matchesBranch = branch === "all" || p.branch === branch;
    const matchesGen = generation === "all" || String(p.gen) === generation;
    return matchesQuery && matchesBranch && matchesGen;
  });

  return (
    <section className="grid gap-4 xl:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)]">
      <div>
        <div className="mb-4 grid gap-2 md:grid-cols-3">
          <input className="sans rounded-xl border border-[#d9cfc0] bg-white px-3 py-2" placeholder="Search people" value={query} onChange={(e) => setQuery(e.target.value)} />
          <select className="sans rounded-xl border border-[#d9cfc0] bg-white px-3 py-2" value={branch} onChange={(e) => setBranch(e.target.value)}>
            <option value="all">All branches</option>
            {tree.meta.branches.map((b) => (
              <option key={b.id} value={b.id}>{b.label}</option>
            ))}
          </select>
          <select className="sans rounded-xl border border-[#d9cfc0] bg-white px-3 py-2" value={generation} onChange={(e) => setGeneration(e.target.value)}>
            <option value="all">All generations</option>
            {generations.map((g) => (
              <option key={g} value={String(g)}>{genLabel(g)}</option>
            ))}
          </select>
        </div>
        <p className="sans mb-3 text-sm text-[#5d6b78]">{filtered.length} of {tree.people.length} people</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {filtered.map((person) => {
            const portrait = photos.portraitFor(tree.meta.id, person.id);
            const branchStyle = tree.meta.branches.find((b) => b.id === person.branch);
            return (
              <button
                key={person.id}
                className={`rounded-2xl border p-3 text-left ${selectedId === person.id ? "border-[#2c3e50] bg-[#fffdf8]" : "border-[#d9cfc0] bg-[#fffdf8]"}`}
                onClick={() => onSelect(person.id)}
              >
                <div className="flex gap-3">
                  <div className="h-14 w-14 overflow-hidden rounded-xl bg-[#f6f1e8]">
                    {portrait ? <img src={photoObjectUrl(portrait)} alt="" className="h-full w-full object-cover" /> : <div className="flex h-full items-center justify-center text-[#5d6b78]">{person.short.slice(0, 1)}</div>}
                  </div>
                  <div>
                    <p className="font-semibold text-[#2c3e50]">{person.name}</p>
                    <p className="text-sm text-[#5d6b78]">{person.lifespan}</p>
                    <p className="sans text-xs" style={{ color: branchStyle?.color }}>{branchStyle?.label} · {genLabel(person.gen)}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
      {selected ? <PersonPanel tree={tree} person={selected} photos={photos} onOpenPerson={onSelect} /> : null}
    </section>
  );
}
