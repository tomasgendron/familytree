import { useMemo, useState } from "react";
import type { FamilyTreeDataset } from "../data/types";

export function SourcesView({
  tree,
  selectedSourceId,
  onSelectSource,
  onSelectPerson,
}: {
  tree: FamilyTreeDataset;
  selectedSourceId: string;
  onSelectSource: (id: string) => void;
  onSelectPerson: (id: string) => void;
}) {
  const [mode, setMode] = useState<"gallery" | "index">("gallery");
  const people = useMemo(() => new Map(tree.people.map((p) => [p.id, p])), [tree.people]);
  const places = useMemo(() => new Map(tree.places.map((p) => [p.id, p])), [tree.places]);
  const rec = tree.sources.find((s) => s.id === selectedSourceId) ?? tree.sources[0];

  return (
    <section className="space-y-8">
      <div>
        <div className="mb-3 flex gap-2">
          {(["gallery", "index"] as const).map((id) => (
            <button key={id} className={`sans rounded-full px-3 py-1 text-sm capitalize ${mode === id ? "bg-[#2c3e50] text-white" : "border border-[#d9cfc0]"}`} onClick={() => setMode(id)}>
              {id}
            </button>
          ))}
        </div>
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(280px,1fr)]">
          <div className={mode === "gallery" ? "grid gap-2 sm:grid-cols-2" : "flex flex-col gap-2"}>
            {tree.sources.map((source) => (
              <button
                key={source.id}
                className={`rounded-2xl border p-3 text-left ${rec?.id === source.id ? "border-[#2c3e50] bg-[#fffdf8]" : "border-[#d9cfc0] bg-[#fffdf8]"}`}
                onClick={() => onSelectSource(source.id)}
              >
                <p className="sans text-xs text-[#5d6b78]">{source.kind} · {source.date}</p>
                <p className="font-semibold">{source.title}</p>
                {mode === "gallery" ? <p className="text-sm text-[#5d6b78]">{source.repo}</p> : null}
              </button>
            ))}
          </div>
          {rec ? (
            <div className="rounded-3xl border border-[#d9cfc0] bg-[#fffdf8] p-5">
              <h3 className="text-2xl text-[#2c3e50]">{rec.title}</h3>
              <dl className="mt-3 space-y-1 text-sm">
                <div><dt className="inline text-[#5d6b78]">Type: </dt><dd className="inline">{rec.kind}</dd></div>
                <div><dt className="inline text-[#5d6b78]">Repository: </dt><dd className="inline">{rec.repo}</dd></div>
                <div><dt className="inline text-[#5d6b78]">Date: </dt><dd className="inline">{rec.date}</dd></div>
                <div><dt className="inline text-[#5d6b78]">Place: </dt><dd className="inline">{places.get(rec.place)?.name ?? rec.place}</dd></div>
              </dl>
              <p className="mt-4 text-sm text-[#5d6b78]">Extracted facts</p>
              <ul className="mt-1 list-disc space-y-1 pl-5 leading-7">
                {rec.facts.map((fact) => <li key={fact}>{fact}</li>)}
              </ul>
              {rec.original ? <p className="mt-3 text-sm text-[#5d6b78]">Source note: {rec.original}{rec.translation ? ` — ${rec.translation}` : ""}</p> : null}
              {rec.href ? (
                <a className="mt-3 inline-block text-[#3f5e78] underline" href={rec.href} target="_blank" rel="noreferrer">Open the record</a>
              ) : null}
              <p className="mt-4 text-sm text-[#5d6b78]">People in this record</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {rec.people.map((id) => {
                  const person = people.get(id);
                  if (!person) return null;
                  return (
                    <button key={id} className="underline decoration-[#d9cfc0]" onClick={() => onSelectPerson(id)}>
                      {person.name}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <div className="rounded-3xl border border-[#d9cfc0] bg-[#fffdf8] p-6">
        <h2 className="text-2xl text-[#2c3e50]">Research notes</h2>
        {tree.research.map((chapter) => (
          <div key={chapter.heading} className="mt-5">
            <h3 className="text-xl text-[#2c3e50]">{chapter.heading}</h3>
            {chapter.paras.map((para) => {
              const nums = para.refs.map((id) => tree.sources.findIndex((s) => s.id === id) + 1).filter((n) => n > 0);
              return (
                <p key={para.text} className="mt-2 leading-7">
                  {para.text}
                  {nums.length ? <sup> {nums.join(", ")}</sup> : null}
                </p>
              );
            })}
          </div>
        ))}
        <h3 className="mt-8 text-xl text-[#2c3e50]">Methodology and context</h3>
        <ul className="mt-2 list-disc space-y-2 pl-5 leading-7">
          {tree.methodology.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <h3 className="mt-8 text-xl text-[#2c3e50]">Sources</h3>
        <ol className="mt-2 list-decimal space-y-1 pl-5">
          {tree.sources.map((source) => (
            <li key={source.id}>
              {source.href ? <a className="text-[#3f5e78] underline" href={source.href} target="_blank" rel="noreferrer">{source.title}</a> : source.title}
              <span className="text-[#5d6b78]"> · {source.repo}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
