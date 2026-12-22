import { useMemo, useState } from "react";
import type { FamilyTreeDataset, PlaceEntry } from "../data/types";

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

function project(place: PlaceEntry, bounds: { minLat: number; maxLat: number; minLng: number; maxLng: number }, w: number, h: number) {
  const x = ((place.lng - bounds.minLng) / (bounds.maxLng - bounds.minLng || 1)) * (w - 40) + 20;
  const y = ((bounds.maxLat - place.lat) / (bounds.maxLat - bounds.minLat || 1)) * (h - 40) + 20;
  return { x, y };
}

function regionColor(region: string): string {
  if (region.includes("Norway")) return "#3F5E78";
  if (region.includes("Sweden")) return "#A8763E";
  if (region.includes("Germany") || region.includes("Denmark")) return "#6B4F3A";
  if (region.includes("Canada")) return "#6B7F5E";
  return "#7A5C3E";
}

export function MapView({
  tree,
  selectedPlaceId,
  onSelectPlace,
  onSelectPerson,
}: {
  tree: FamilyTreeDataset;
  selectedPlaceId: string;
  onSelectPlace: (id: string) => void;
  onSelectPerson: (id: string) => void;
}) {
  const [era, setEra] = useState("All");
  const people = useMemo(() => new Map(tree.people.map((p) => [p.id, p])), [tree.people]);
  const shown = tree.places.filter((p) => era === "All" || p.eras.includes(era));
  const selected = tree.places.find((p) => p.id === selectedPlaceId) ?? shown[0] ?? tree.places[0];

  const europe = shown.filter((p) => p.lng > -20);
  const america = shown.filter((p) => p.lng <= -20);

  return (
    <section>
      <div className="mb-4 flex flex-wrap gap-2">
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
      <div className="grid gap-4 lg:grid-cols-2">
        <RegionMap title="Europe" places={europe} selectedId={selected?.id} onSelect={onSelectPlace} />
        <RegionMap title="North America" places={america} selectedId={selected?.id} onSelect={onSelectPlace} />
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {shown.map((place) => (
          <button
            key={place.id}
            className={`sans rounded-full border px-3 py-1 text-sm ${place.id === selected?.id ? "border-[#2c3e50] bg-[#2c3e50] text-white" : "border-[#d9cfc0] bg-[#fffdf8]"}`}
            onClick={() => onSelectPlace(place.id)}
          >
            {place.name}
          </button>
        ))}
      </div>
      {selected ? (
        <div className="mt-4 rounded-3xl border border-[#d9cfc0] bg-[#fffdf8] p-5">
          <h3 className="text-2xl text-[#2c3e50]">{selected.name}</h3>
          <p className="text-[#5d6b78]">{selected.region} · {selected.era}</p>
          <p className="mt-2 leading-7">{selected.text}</p>
          <p className="mt-3 text-sm text-[#5d6b78]">People tied to this place</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {selected.people.map((id) => {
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
    </section>
  );
}

function RegionMap({
  title,
  places,
  selectedId,
  onSelect,
}: {
  title: string;
  places: PlaceEntry[];
  selectedId?: string;
  onSelect: (id: string) => void;
}) {
  const w = 520;
  const h = 340;
  const bounds = places.length
    ? {
        minLat: Math.min(...places.map((p) => p.lat)) - 1.5,
        maxLat: Math.max(...places.map((p) => p.lat)) + 1.5,
        minLng: Math.min(...places.map((p) => p.lng)) - 1.5,
        maxLng: Math.max(...places.map((p) => p.lng)) + 1.5,
      }
    : { minLat: 0, maxLat: 1, minLng: 0, maxLng: 1 };
  const points = places.map((place, index) => ({ place, index, ...project(place, bounds, w, h) }));
  for (let iter = 0; iter < 40; iter++) {
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const dx = points[j].x - points[i].x;
        const dy = points[j].y - points[i].y;
        const dist = Math.hypot(dx, dy) || 0.01;
        if (dist < 18) {
          const push = (18 - dist) / 2;
          const ox = (dx / dist) * push;
          const oy = (dy / dist) * push;
          points[i].x -= ox;
          points[i].y -= oy;
          points[j].x += ox;
          points[j].y += oy;
        }
      }
    }
  }

  return (
    <div className="rounded-3xl border border-[#d9cfc0] bg-[#e7eef2] p-3">
      <p className="sans mb-2 text-sm font-semibold text-[#2c3e50]">{title}</p>
      <svg viewBox={`0 0 ${w} ${h}`} className="h-72 w-full rounded-2xl bg-[#d7e3ea]">
        <rect x="0" y="0" width={w} height={h} fill="#d5e2ea" />
        {points.map(({ place, index, x, y }) => {
          const active = place.id === selectedId;
          return (
            <g key={place.id} onClick={() => onSelect(place.id)} className="cursor-pointer">
              <circle cx={x} cy={y} r={active ? 11 : 8} fill={regionColor(place.region)} stroke="#fffdf8" strokeWidth={2} />
              <text x={x} y={y + 3} textAnchor="middle" fill="white" fontSize="9">{index + 1}</text>
            </g>
          );
        })}
        {!places.length ? <text x={w / 2} y={h / 2} textAnchor="middle" fill="#5d6b78">No places in this era</text> : null}
      </svg>
    </div>
  );
}
