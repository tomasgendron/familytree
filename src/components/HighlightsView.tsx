import { useMemo, useState } from "react";
import {
  CARD_PORTRAITS,
  HIGHLIGHT_BRANCH_LABELS,
  HIGHLIGHT_CATEGORY_LABELS,
  HIGHLIGHTS,
  PORTRAITS,
  type HighlightBranch,
  type HighlightCategory,
} from "../data/highlights";
import { findPersonLocation } from "../data/trees";
import { portraitSrc } from "../lib/assets";

const CATEGORIES: { id: "all" | HighlightCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "royalty", label: "Royalty & Courts" },
  { id: "office", label: "Bishops & Office" },
  { id: "wars", label: "Wars & Military" },
  { id: "tidbits", label: "Historical Tidbits" },
];

const BRANCHES: { id: "all" | HighlightBranch; label: string; color?: string }[] = [
  { id: "all", label: "All branches" },
  { id: "ys", label: "Younggren & Solem", color: "#3F5E78" },
  { id: "anderson", label: "Anderson (Annie)", color: "#A8763E" },
  { id: "gendron", label: "Gendron (Célestin)", color: "#6B4F3A" },
  { id: "villeneuve", label: "Villeneuve (Alida)", color: "#4F5D4A" },
];

function portraitBy(key: string) {
  return PORTRAITS.find((portrait) => portrait.key === key);
}

export function HighlightsView({ onOpenPerson }: { onOpenPerson: (treeId: string, personId: string) => void }) {
  const [category, setCategory] = useState<"all" | HighlightCategory>("all");
  const [branch, setBranch] = useState<"all" | HighlightBranch>("all");

  const shown = useMemo(
    () => HIGHLIGHTS.filter((item) => (category === "all" || item.cat === category) && (branch === "all" || item.branches.includes(branch))),
    [category, branch],
  );

  const countFor = (id: "all" | HighlightCategory) =>
    HIGHLIGHTS.filter((item) => (id === "all" || item.cat === id) && (branch === "all" || item.branches.includes(branch))).length;

  return (
    <section className="space-y-8">
      <div>
        <p className="sans text-xs uppercase tracking-[0.2em] text-[#a8763e]">Historical Highlights</p>
        <h2 className="mt-1 text-3xl text-[#2c3e50]">Tidbits across the four branches</h2>
        <p className="mt-2 max-w-3xl leading-7 text-[#5d6b78]">
          Royalty, royal courts, bishops and public office, wars, and historical connections drawn from national biographies and peer-reviewed genealogy. Each card names the lineage link; click an ancestor to open that person&apos;s tree and profile.
        </p>
      </div>

      <div>
        <h3 className="text-2xl text-[#2c3e50]">Surviving Portraits &amp; Likenesses</h3>
        <p className="mt-1 max-w-3xl text-[#5d6b78]">
          Six early ancestors and royal forebears with a surviving painted, engraved or sculpted likeness. No portrait of Anne Couvent herself is known.
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PORTRAITS.map((portrait) => (
            <figure key={portrait.key} className="overflow-hidden rounded-3xl border border-[#d9cfc0] bg-[#fffdf8]">
              <div className="flex h-64 items-center justify-center bg-[#f6f1e8] p-3">
                <img src={portraitSrc(portrait.file)} alt={portrait.alt} className="max-h-full max-w-full object-contain" />
              </div>
              <figcaption className="space-y-1 p-4">
                <p className="font-semibold text-[#2c3e50]">{portrait.name}</p>
                <p className="text-sm text-[#5d6b78]">{portrait.caption}</p>
                <a className="sans text-sm text-[#3f5e78] underline" href={portrait.href} target="_blank" rel="noreferrer">
                  {portrait.credit}
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        {CATEGORIES.map((item) => (
          <button
            key={item.id}
            className={`sans rounded-full px-3 py-1 text-sm ${category === item.id ? "bg-[#2c3e50] text-white" : "border border-[#d9cfc0] bg-[#fffdf8]"}`}
            aria-pressed={category === item.id}
            onClick={() => setCategory(item.id)}
          >
            {item.label} <span className={category === item.id ? "text-[#e8d5b5]" : "text-[#5d6b78]"}>{countFor(item.id)}</span>
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by branch">
        <span className="sans text-sm text-[#5d6b78]">Branch</span>
        {BRANCHES.map((item) => (
          <button
            key={item.id}
            className={`sans rounded-full px-3 py-1 text-sm ${branch === item.id ? "bg-[#2c3e50] text-white" : "border border-[#d9cfc0] bg-[#fffdf8]"}`}
            aria-pressed={branch === item.id}
            onClick={() => setBranch(item.id)}
          >
            {item.color ? <span className="mr-2 inline-block h-2 w-2 rounded-full" style={{ background: item.color }} /> : null}
            {item.label}
          </button>
        ))}
        <span className="sans text-sm text-[#5d6b78]">
          {shown.length} of {HIGHLIGHTS.length} highlights · {HIGHLIGHTS.filter((item) => item.status === "Verified").length} verified ·{" "}
          {HIGHLIGHTS.filter((item) => item.status === "Collateral").length} collateral ·{" "}
          {HIGHLIGHTS.filter((item) => item.status === "Disputed / Tradition").length} disputed
        </span>
      </div>

      {shown.length === 0 ? (
        <p className="rounded-3xl border border-[#d9cfc0] bg-[#fffdf8] p-6 text-[#5d6b78]">
          No highlights match this category and branch. Choose All or another branch to see more cards.
        </p>
      ) : null}

      <div className="grid gap-4 lg:grid-cols-2">
        {shown.map((item) => {
          const honesty = item.id === "honesty";
          const portraits = (CARD_PORTRAITS[item.id] ?? []).map(portraitBy).filter((portrait) => portrait !== undefined);
          return (
            <article
              key={item.id}
              className={`rounded-3xl border border-[#d9cfc0] bg-[#fffdf8] p-5 ${honesty ? "lg:col-span-2 border-l-4 border-l-[#3F5E78]" : ""}`}
            >
              <div className="flex flex-wrap gap-2">
                <span className="sans rounded-full border border-[#d9cfc0] px-2 py-0.5 text-xs">{HIGHLIGHT_CATEGORY_LABELS[item.cat]}</span>
                <span className="sans rounded-full border border-[#d9cfc0] px-2 py-0.5 text-xs">{item.era}</span>
                {item.branches.map((id) => (
                  <span key={id} className="sans rounded-full border border-[#d9cfc0] px-2 py-0.5 text-xs">
                    {HIGHLIGHT_BRANCH_LABELS[id]}
                  </span>
                ))}
                <span className={`sans rounded-full border px-2 py-0.5 text-xs font-semibold ${item.status === "Verified" ? "border-[#d9cfc0]" : "border-dashed border-[#a8763e]"}`}>
                  {item.status}
                </span>
              </div>
              <h3 className="mt-3 text-xl text-[#2c3e50]">{item.title}</h3>
              {portraits.length ? (
                <div className="mt-3 flex flex-wrap gap-3">
                  {portraits.map((portrait) => (
                    <figure key={portrait.key} className={portraits.length > 1 ? "w-28" : "w-36"}>
                      <img src={portraitSrc(portrait.file)} alt={portrait.alt} className="w-full rounded-2xl border border-[#d9cfc0] bg-[#f6f1e8] object-contain" />
                      <figcaption className="mt-1 text-xs text-[#5d6b78]">{portrait.name}</figcaption>
                    </figure>
                  ))}
                </div>
              ) : null}
              <p className="mt-3 leading-7">{item.story}</p>
              <p className="mt-3 text-sm leading-6">
                <span className="text-[#5d6b78]">Lineage link: </span>
                {item.lineage}
              </p>
              {item.people.some((id) => findPersonLocation(id)) ? (
                <div className="mt-3">
                  <p className="sans text-sm text-[#5d6b78]">Ancestors on the tree</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {item.people.map((id) => {
                      const location = findPersonLocation(id);
                      if (!location) return null;
                      return (
                        <button
                          key={id}
                          className="rounded-full border border-[#d9cfc0] px-3 py-1 text-left text-sm underline decoration-[#d9cfc0] underline-offset-2"
                          onClick={() => onOpenPerson(location.tree.meta.id, id)}
                        >
                          {location.person.name} <span className="text-[#5d6b78]">{location.person.lifespan}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : null}
              <div className="mt-3">
                <p className="sans text-sm text-[#5d6b78]">Sources</p>
                <ul className="mt-1 list-disc space-y-1 pl-5 text-sm leading-6">
                  {item.sources.map((source) => (
                    <li key={source.title}>
                      {source.href ? (
                        <a className="text-[#3f5e78] underline" href={source.href} target="_blank" rel="noreferrer">
                          {source.title}
                        </a>
                      ) : (
                        source.title
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
