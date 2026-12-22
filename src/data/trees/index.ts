import type { FamilyTreeDataset } from "../types";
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
