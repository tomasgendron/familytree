import { useEffect, useMemo, useState } from "react";
import { DirectoryView } from "./components/DirectoryView";
import { FamilyTreeView } from "./components/FamilyTreeView";
import { HighlightsView } from "./components/HighlightsView";
import { MapView } from "./components/MapView";
import { PhotoBackupModal } from "./components/PhotoBackupModal";
import { PlaceholderTree } from "./components/PlaceholderTree";
import { SourcesView } from "./components/SourcesView";
import { StoriesView } from "./components/StoriesView";
import { TimelineView } from "./components/TimelineView";
import { FAMILY_TREES, getTree, isTreePopulated } from "./data/trees";
import { HIGHLIGHTS } from "./data/highlights";
import { usePhotos } from "./hooks/usePhotos";
import { useStories } from "./hooks/useStories";
import { requestPersistentStorage } from "./lib/db";

type View = "tree" | "directory" | "timeline" | "places" | "sources" | "highlights" | "stories";

const VIEWS: { id: View; label: string }[] = [
  { id: "tree", label: "Tree" },
  { id: "directory", label: "Directory" },
  { id: "timeline", label: "Timeline" },
  { id: "places", label: "Places" },
  { id: "sources", label: "Sources" },
  { id: "highlights", label: "Highlights" },
  { id: "stories", label: "Stories" },
];

export default function App() {
  const photos = usePhotos();
  const stories = useStories();
  const [treeId, setTreeId] = useState(FAMILY_TREES[0].meta.id);
  const tree = getTree(treeId);
  const populated = isTreePopulated(tree);
  const [view, setView] = useState<View>("tree");
  const [selectedPerson, setSelectedPerson] = useState(tree.meta.defaultPersonId ?? tree.people[0]?.id ?? "");
  const [selectedSource, setSelectedSource] = useState(tree.meta.defaultSourceId ?? tree.sources[0]?.id ?? "");
  const [selectedPlace, setSelectedPlace] = useState(tree.meta.defaultPlaceId ?? tree.places[0]?.id ?? "");
  const [query, setQuery] = useState("");
  const [backupOpen, setBackupOpen] = useState(false);

  useEffect(() => {
    void requestPersistentStorage();
  }, []);

  const applyTree = (id: string) => {
    const next = getTree(id);
    setTreeId(id);
    setQuery("");
    setSelectedPerson(next.meta.defaultPersonId ?? next.people[0]?.id ?? "");
    setSelectedSource(next.meta.defaultSourceId ?? next.sources[0]?.id ?? "");
    setSelectedPlace(next.meta.defaultPlaceId ?? next.places[0]?.id ?? "");
    return next;
  };

  const switchTree = (id: string) => {
    applyTree(id);
    setView("tree");
  };

  const openPerson = (id: string) => {
    setSelectedPerson(id);
    setView("tree");
  };

  const openPersonOnTree = (nextTreeId: string, personId: string) => {
    applyTree(nextTreeId);
    setSelectedPerson(personId);
    setView("tree");
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q || !populated) return [];
    const out: { kind: string; id: string; label: string }[] = [];
    tree.people.forEach((p) => {
      if (`${p.name} ${p.lifespan} ${p.story}`.toLowerCase().includes(q)) out.push({ kind: "Person", id: p.id, label: `${p.name} · ${p.lifespan}` });
    });
    tree.places.forEach((p) => {
      if (`${p.name} ${p.region}`.toLowerCase().includes(q)) out.push({ kind: "Place", id: p.id, label: p.name });
    });
    tree.sources.forEach((s) => {
      if (`${s.title} ${s.repo} ${s.kind}`.toLowerCase().includes(q)) out.push({ kind: "Record", id: s.id, label: s.title });
    });
    return out.slice(0, 10);
  }, [query, populated, tree]);

  const sharedView = view === "highlights" || view === "stories";
  const showNav = populated || sharedView;

  return (
    <div className="min-h-screen">
      <header className="border-b border-[#d9cfc0] bg-[#fffdf8]/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="sans text-xs uppercase tracking-[0.22em] text-[#a8763e]">Four grandparent branches</p>
              <h1 className="text-3xl text-[#2c3e50]">
                {view === "highlights" ? "Historical Highlights" : view === "stories" ? "Family Stories" : tree.meta.title}
              </h1>
              <p className="mt-1 max-w-3xl text-[#5d6b78]">
                {view === "highlights"
                  ? "Royalty, office, wars, and tidbits across Younggren & Solem, Anderson, Gendron, and Villeneuve, with surviving portraits and likenesses."
                  : view === "stories"
                    ? "Written stories and photos that belong to the whole family, saved in this browser on this device."
                    : tree.meta.summary}
              </p>
            </div>
            <button className="sans rounded-full border border-[#d9cfc0] bg-white px-4 py-2 text-sm" onClick={() => setBackupOpen(true)}>
              Family Backup
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {FAMILY_TREES.map((item) => {
              const active = item.meta.id === treeId;
              const count = item.people.length;
              const badge = item.meta.status === "in-progress" ? "In Progress" : item.meta.status === "planned" ? "Coming Soon" : `${count} people`;
              return (
                <button
                  key={item.meta.id}
                  onClick={() => switchTree(item.meta.id)}
                  className={`rounded-2xl border px-3 py-2 text-left ${active ? "border-[#2c3e50] bg-[#2c3e50] text-white" : "border-[#d9cfc0] bg-white"}`}
                >
                  <div className="font-semibold">{item.meta.shortTitle}</div>
                  <div className={`sans text-xs ${active ? "text-[#e8d5b5]" : "text-[#5d6b78]"}`}>{badge}</div>
                </button>
              );
            })}
          </div>

          {showNav ? (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <nav className="sans flex flex-wrap gap-1 rounded-3xl bg-[#f6f1e8] p-1">
                {VIEWS.map((item) => (
                  <button
                    key={item.id}
                    className={`rounded-full px-3 py-1.5 text-sm ${view === item.id ? "bg-[#2c3e50] text-white" : ""}`}
                    onClick={() => setView(item.id)}
                  >
                    {item.label}
                    {item.id === "sources" ? ` (${tree.sources.length})` : ""}
                    {item.id === "places" ? ` (${tree.places.length})` : ""}
                    {item.id === "directory" ? ` (${tree.people.length})` : ""}
                    {item.id === "highlights" ? ` (${HIGHLIGHTS.length})` : ""}
                    {item.id === "stories" && stories.ready ? ` (${stories.stories.length})` : ""}
                  </button>
                ))}
              </nav>
              {sharedView ? null : (
                <input
                  className="sans w-full max-w-sm rounded-full border border-[#d9cfc0] bg-white px-4 py-2 text-sm"
                  placeholder="Search people, places, records"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              )}
            </div>
          ) : null}

          {results.length && !sharedView ? (
            <div className="rounded-2xl border border-[#d9cfc0] bg-white p-2">
              {results.map((result) => (
                <button
                  key={result.kind + result.id}
                  className="block w-full rounded-xl px-3 py-2 text-left hover:bg-[#f6f1e8]"
                  onClick={() => {
                    setQuery("");
                    if (result.kind === "Person") openPerson(result.id);
                    else if (result.kind === "Place") {
                      setSelectedPlace(result.id);
                      setView("places");
                    } else {
                      setSelectedSource(result.id);
                      setView("sources");
                    }
                  }}
                >
                  <span className="sans text-xs text-[#5d6b78]">{result.kind} · </span>
                  {result.label}
                </button>
              ))}
            </div>
          ) : null}
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6">
        {view === "highlights" ? (
          <HighlightsView onOpenPerson={openPersonOnTree} />
        ) : view === "stories" ? (
          <StoriesView stories={stories} />
        ) : !populated ? (
          <PlaceholderTree tree={tree} />
        ) : view === "tree" ? (
          <FamilyTreeView tree={tree} selectedId={selectedPerson} onSelect={setSelectedPerson} photos={photos} />
        ) : view === "directory" ? (
          <DirectoryView tree={tree} selectedId={selectedPerson} onSelect={setSelectedPerson} photos={photos} />
        ) : view === "timeline" ? (
          <TimelineView tree={tree} onSelect={openPerson} />
        ) : view === "places" ? (
          <MapView tree={tree} selectedPlaceId={selectedPlace} onSelectPlace={setSelectedPlace} onSelectPerson={openPerson} />
        ) : (
          <SourcesView tree={tree} selectedSourceId={selectedSource} onSelectSource={setSelectedSource} onSelectPerson={openPerson} />
        )}
      </main>

      {backupOpen ? <PhotoBackupModal photos={photos} stories={stories} onClose={() => setBackupOpen(false)} /> : null}
    </div>
  );
}
