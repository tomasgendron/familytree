import type { FamilyTreeDataset } from "../data/types";

export function PlaceholderTree({ tree }: { tree: FamilyTreeDataset }) {
  const badge = tree.meta.status === "in-progress" ? "In Progress" : "Coming Soon";
  return (
    <section className="mx-auto max-w-3xl rounded-3xl border border-[#d9cfc0] bg-[#fffdf8] p-8 shadow-sm">
      <p className="sans text-xs uppercase tracking-[0.2em] text-[#a8763e]">{badge}</p>
      <h2 className="mt-2 text-3xl text-[#2c3e50]">{tree.meta.title}</h2>
      <p className="mt-2 text-[#5d6b78]">{tree.meta.origin}</p>
      <p className="mt-4 leading-7">{tree.meta.summary}</p>
      {tree.research.map((chapter) => (
        <div key={chapter.heading} className="mt-6">
          <h3 className="text-xl text-[#2c3e50]">{chapter.heading}</h3>
          {chapter.paras.map((para) => (
            <p key={para.text} className="mt-2 leading-7">
              {para.text}
            </p>
          ))}
        </div>
      ))}
      <div className="mt-6 rounded-2xl bg-[#f6f1e8] p-4">
        <p className="sans text-sm font-semibold text-[#2c3e50]">How to populate this tree</p>
        <p className="mt-2 leading-7">{tree.meta.placeholderHint}</p>
        <p className="sans mt-3 text-sm text-[#5d6b78]">
          Data file: <code>{tree.meta.dataFile}</code>
        </p>
      </div>
    </section>
  );
}
