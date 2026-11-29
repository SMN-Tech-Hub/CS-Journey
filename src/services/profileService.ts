import { curriculum } from "@/data/curriculum";
import type { CurriculumItem } from "@/types/curriculum";

export function getCurriculum(): CurriculumItem[] {
  return [...curriculum];
}
