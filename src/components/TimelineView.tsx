import { useMemo, useState } from "react";
import type { FamilyTreeDataset } from "../data/types";

const ERAS = [
  { value: "All", label: "All eras" },
  { value: "1400", label: "1400s" },
  { value: "1500", label: "1500s" },
  { value: "1600", label: "1600s" },
  { value: "1700", label: "1700s" },
  { value: "1800", label: "1800s" },
  { value: "1900", label: "1900s" },
  { value: "2000", label: "2000s" },
];

function eraOf(sort: number): string {
  return String(Math.floor(sort / 100) * 100);
}

export function TimelineView({ tree, onSelect }: { tree: FamilyTreeDataset; onSelect: (id: string) => void }) {
  const [era, setEra] = useState("All");
  const people = useMemo(() => new Map(tree.people.map((p) => [p.id, p])), [tree.people]);
  const events = [...tree.timeline]
    .sort((a, b) => a.sort - b.sort)
    .filter((event) => era === "All" || eraOf(event.sort) === era);

  return (
    <section>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        {ERAS.map((item) => (
          <button
            key={item.value}
            className={`sans rounded-full px-3 py-1 text-sm ${era === item.value ? "bg-[#2c3e50] text-white" : "border border-[#d9cfc0] bg-[#fffdf8]"}`}
            onClick={() => setEra(item.value)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="space-y-0">
        {events.map((event) => (
          <article key={event.title} className="flex flex-wrap gap-4 border-l-2 border-[#d9cfc0] pb-5 pl-4">
            <div className="min-w-20 font-semibold text-[#2c3e50]">{event.year}</div>
            <div className="min-w-[240px] flex-1">
              <h3 className="font-semibold">{event.title}</h3>
              <p className="mt-1 leading-7">{event.text}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {event.people.map((id) => {
                  const person = people.get(id);
                  if (!person) return null;
                  return (
                    <button key={id} className="text-sm underline decoration-[#d9cfc0]" onClick={() => onSelect(id)}>
                      {person.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
