import type { FamilyTreeDataset, Person } from "../types";
import { andersson } from "./andersson";
import { gendron } from "./gendron";
import { villeneuve } from "./villeneuve";
import { younggrenSolem } from "./younggren-solem";

export const FAMILY_TREES: FamilyTreeDataset[] = [
  younggrenSolem,
  andersson,
  gendron,
  villeneuve,
];

export function getTree(id: string): FamilyTreeDataset {
  return FAMILY_TREES.find((tree) => tree.meta.id === id) ?? FAMILY_TREES[0];
}

export function isTreePopulated(tree: FamilyTreeDataset): boolean {
  return tree.people.length > 0;
}

function preferredTreeId(person: Person): string {
  if (person.branch === "anderson") return "andersson";
  if (person.branch === "gendron" || person.branch === "fournier") return "gendron";
  if (person.branch === "villeneuve" || person.branch === "tremblay") return "villeneuve";
  return "younggren-solem";
}

export function findPersonLocation(personId: string): { tree: FamilyTreeDataset; person: Person } | undefined {
  const matches = FAMILY_TREES.flatMap((tree) => {
    const person = tree.people.find((item) => item.id === personId);
    return person ? [{ tree, person }] : [];
  });
  if (!matches.length) return undefined;
  const preferred = preferredTreeId(matches[0].person);
  return matches.find((match) => match.tree.meta.id === preferred) ?? matches[0];
}
