import { useEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import type { FamilyTreeDataset, Person, StoredPhoto } from "../data/types";
import type { PhotoApi } from "../hooks/usePhotos";
import { buildLayout, lineageIds } from "../lib/layout";
import { photoObjectUrl } from "../lib/photos";
import { PersonPanel } from "./PersonPanel";

export function FamilyTreeView({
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
  const [layout, setLayout] = useState<"fan" | "pedigree">("fan");
  const [zoom, setZoom] = useState(1);
  const [hover, setHover] = useState<string | null>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; left: number; top: number; moved: boolean } | null>(null);

  const built = useMemo(
    () => buildLayout(tree.people, tree.meta.anchorIds, tree.meta.childIds),
    [tree],
  );
  const size = layout === "fan" ? built.fanSize : built.pedigreeSize;

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const focusId = selectedId || tree.meta.anchorIds[0] || "";
    const focus = layout === "fan" ? built.fan.get(focusId) ?? built.fan.get(tree.meta.anchorIds[0] ?? "") : built.pedigree.get(focusId) ?? built.pedigree.get(tree.meta.anchorIds[0] ?? "");
    if (focus) {
      el.scrollLeft = Math.max(0, focus.x * zoom - el.clientWidth / 2);
      el.scrollTop = Math.max(0, focus.y * zoom - el.clientHeight / 2);
    } else {
      el.scrollLeft = Math.max(0, (el.scrollWidth - el.clientWidth) / 2);
      el.scrollTop = Math.max(0, (el.scrollHeight - el.clientHeight) / 2);
    }
  }, [layout, zoom, tree.meta.id, tree.meta.anchorIds, built, selectedId]);

  const people = useMemo(() => new Map(tree.people.map((p) => [p.id, p])), [tree.people]);
  const selected = people.get(selectedId) ?? tree.people[0];
  const hl = hover ? lineageIds(tree.people, hover) : null;
  const color = (branch: string) => tree.meta.branches.find((b) => b.id === branch)?.color ?? "#6b7f5e";

  const posOf = (id: string) => (layout === "fan" ? built.fan.get(id) : built.pedigree.get(id));

  return (
    <section>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <div className="sans flex rounded-full bg-[#f6f1e8] p-1">
          {(["fan", "pedigree"] as const).map((id) => (
            <button key={id} className={`rounded-full px-3 py-1 text-sm capitalize ${layout === id ? "bg-[#2c3e50] text-white" : ""}`} onClick={() => { setLayout(id); setZoom(1); }}>
              {id}
            </button>
          ))}
        </div>
        <button className="sans rounded-full border border-[#d9cfc0] px-3 py-1 text-sm" onClick={() => setZoom((z) => Math.min(3, z * 1.25))}>Zoom in</button>
        <button className="sans rounded-full border border-[#d9cfc0] px-3 py-1 text-sm" onClick={() => setZoom((z) => Math.max(0.25, z / 1.25))}>Zoom out</button>
        <button
          className="sans rounded-full border border-[#d9cfc0] px-3 py-1 text-sm"
          onClick={() => {
            const el = scroller.current;
            if (!el) return;
            setZoom(Math.min(el.clientWidth / size.w, el.clientHeight / size.h));
          }}
        >
          Fit
        </button>
        <p className="sans text-sm text-[#5d6b78]">Drag to pan, scroll to zoom. Hover a person to trace their line; click to open their profile.</p>
      </div>
      <div className="grid gap-4 xl:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)]">
        <div
          ref={scroller}
          className="h-[70vh] cursor-grab select-none overflow-auto rounded-3xl border border-[#d9cfc0] bg-[#fffdf8] active:cursor-grabbing"
          onWheel={(e) => {
            if (!e.ctrlKey && Math.abs(e.deltaY) < 40) return;
            setZoom((z) => Math.min(3, Math.max(0.25, z * (e.deltaY > 0 ? 0.92 : 1.08))));
          }}
          onPointerDown={(e) => {
            const el = scroller.current;
            if (!el) return;
            drag.current = { x: e.clientX, y: e.clientY, left: el.scrollLeft, top: el.scrollTop, moved: false };
          }}
          onPointerMove={(e) => {
            const el = scroller.current;
            if (!drag.current || !el) return;
            const dx = e.clientX - drag.current.x;
            const dy = e.clientY - drag.current.y;
            if (!drag.current.moved && Math.hypot(dx, dy) < 5) return;
            if (!drag.current.moved) {
              drag.current.moved = true;
              el.setPointerCapture(e.pointerId);
            }
            el.scrollLeft = drag.current.left - dx;
            el.scrollTop = drag.current.top - dy;
          }}
          onPointerUp={() => {
            drag.current = null;
          }}
        >
          <svg viewBox={`0 0 ${size.w} ${size.h}`} width={size.w * zoom} height={size.h * zoom} className="block" role="img" aria-label="Family tree">
            {layout === "fan" &&
              Array.from({ length: built.maxGen }, (_, i) => i + 1).map((g) => (
                <path
                  key={g}
                  d={`M${built.cx - built.ringR(g)} ${built.cy} A${built.ringR(g)} ${built.ringR(g)} 0 0 1 ${built.cx + built.ringR(g)} ${built.cy}`}
                  fill="none"
                  stroke="#d9cfc0"
                  strokeDasharray="3 6"
                />
              ))}
            {tree.people.filter((p) => p.tree).flatMap((p) =>
              (p.parents ?? [])
                .filter((id) => people.get(id)?.tree)
                .map((par) => {
                  const a = posOf(p.id);
                  const b = posOf(par);
                  if (!a || !b) return null;
                  const on = hl ? hl.has(p.id) && hl.has(par) : false;
                  const stroke = on ? color(people.get(par)!.branch) : "#cbbba6";
                  if (layout === "fan") {
                    return <line key={p.id + par} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={stroke} strokeWidth={on ? 3 : 1.2} />;
                  }
                  const mx = (a.x + 150 + b.x) / 2;
                  return <path key={p.id + par} d={`M${a.x + 150} ${a.y} H${mx} V${b.y} H${b.x}`} fill="none" stroke={stroke} strokeWidth={on ? 3 : 1.2} />;
                }),
            )}
            {tree.meta.childIds.map((id) => {
              const child = posOf(id);
              if (!child) return null;
              if (layout === "fan") {
                return <line key={"k" + id} x1={built.cx} y1={built.cy + 20} x2={child.x} y2={child.y} stroke="#cbbba6" />;
              }
              const anchors = tree.meta.anchorIds.map((aid) => built.pedigree.get(aid)).filter(Boolean);
              if (anchors.length < 1) return null;
              const my = anchors.reduce((s, p) => s + (p?.y ?? 0), 0) / anchors.length;
              const fx = anchors[0]?.x ?? 0;
              return <path key={"k" + id} d={`M${fx + 150} ${my} H${child.x - 20} V${child.y} H${child.x}`} fill="none" stroke="#cbbba6" />;
            })}
            {tree.people.filter((p) => p.tree).map((p) => (
              <TreeNode
                key={p.id}
                person={p}
                layout={layout}
                pos={posOf(p.id)}
                selected={selectedId === p.id}
                dim={Boolean(hl && !hl.has(p.id))}
                color={color(p.branch)}
                portrait={photos.portraitFor(tree.meta.id, p.id)}
                onSelect={onSelect}
                onHover={setHover}
              />
            ))}
          </svg>
        </div>
        {selected ? <PersonPanel tree={tree} person={selected} photos={photos} onOpenPerson={onSelect} /> : null}
      </div>
    </section>
  );
}

function TreeNode({
  person,
  layout,
  pos,
  selected,
  dim,
  color,
  portrait,
  onSelect,
  onHover,
}: {
  person: Person;
  layout: "fan" | "pedigree";
  pos?: { x: number; y: number; a?: number; ring?: number };
  selected: boolean;
  dim: boolean;
  color: string;
  portrait?: StoredPhoto;
  onSelect: (id: string) => void;
  onHover: (id: string | null) => void;
}) {
  if (!pos) return null;
  const opacity = dim ? 0.25 : 1;
  const handlers = {
    onClick: (e: MouseEvent) => {
      e.stopPropagation();
      onSelect(person.id);
    },
    onMouseEnter: () => onHover(person.id),
    onMouseLeave: () => onHover(null),
    style: { cursor: "pointer" },
  };
  const href = portrait ? photoObjectUrl(portrait) : undefined;

  if (layout === "pedigree" || person.gen <= 0) {
    const w = 150;
    const h = 44;
    const x = layout === "fan" ? pos.x - w / 2 : pos.x;
    return (
      <g opacity={opacity} {...handlers}>
        <rect x={x} y={pos.y - h / 2} width={w} height={h} rx={10} fill="#fffdf8" stroke={selected ? "#243140" : color} strokeWidth={selected ? 3 : 1.8} />
        {href ? <image href={href} x={x + 6} y={pos.y - 14} width={28} height={28} clipPath="inset(0 round 8px)" /> : null}
        <text x={x + w / 2 + (href ? 10 : 0)} y={pos.y - 3} textAnchor="middle" fill="#243140" fontSize={13} fontWeight={600}>{person.short}</text>
        <text x={x + w / 2 + (href ? 10 : 0)} y={pos.y + 13} textAnchor="middle" fill="#5d6b78" fontSize={11}>{person.lifespan}</text>
      </g>
    );
  }

  const ring = pos.ring ?? 0;
  if (ring >= 1) {
    const angle = pos.a ?? 90;
    const flip = angle > 90;
    const rot = flip ? angle + 180 : angle;
    return (
      <g opacity={opacity} {...handlers}>
        <g transform={`rotate(${-rot} ${pos.x} ${pos.y})`}>
          <rect x={pos.x - 40} y={pos.y - 13} width={80} height={26} rx={7} fill="#fffdf8" stroke={selected ? "#243140" : color} strokeWidth={selected ? 3 : 1.8} />
          <text x={pos.x} y={pos.y - 1} textAnchor="middle" fill="#243140" fontSize={10} fontWeight={600}>{person.short}</text>
          <text x={pos.x} y={pos.y + 10} textAnchor="middle" fill="#5d6b78" fontSize={8}>{person.lifespan}</text>
        </g>
      </g>
    );
  }

  return (
    <g opacity={opacity} {...handlers}>
      <circle cx={pos.x} cy={pos.y} r={30} fill="#fffdf8" stroke={selected ? "#243140" : color} strokeWidth={selected ? 3.5 : 2} />
      <text x={pos.x} y={pos.y - 1} textAnchor="middle" fill="#243140" fontSize={person.short.length > 9 ? 9 : 11} fontWeight={600}>{person.short}</text>
      <text x={pos.x} y={pos.y + 12} textAnchor="middle" fill="#5d6b78" fontSize={9}>{person.lifespan}</text>
    </g>
  );
}
