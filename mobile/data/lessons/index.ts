import { AWARENESS_LESSONS } from '@/data/lessons/awarenessLessons';
import { CORE_LESSONS_PART_1 } from '@/data/lessons/coreLessonsPart1';
import { CORE_LESSONS_PART_2 } from '@/data/lessons/coreLessonsPart2';
import type { Lesson } from '@/types';

export const ALL_LESSONS: Lesson[] = [
  ...CORE_LESSONS_PART_1,
  ...CORE_LESSONS_PART_2,
  ...AWARENESS_LESSONS,
].sort((a, b) => a.order - b.order);

export const CORE_LESSONS: Lesson[] = ALL_LESSONS.filter((l) => l.kind === 'category');
export const COMMUNITY_AWARENESS_LESSONS: Lesson[] = ALL_LESSONS.filter((l) => l.kind === 'awareness');

export function getLessonById(id: string): Lesson | undefined {
  return ALL_LESSONS.find((l) => l.id === id);
}

export function getAdjacentLessons(id: string): { prev?: Lesson; next?: Lesson } {
  const idx = ALL_LESSONS.findIndex((l) => l.id === id);
  if (idx === -1) return {};
  return {
    prev: idx > 0 ? ALL_LESSONS[idx - 1] : undefined,
    next: idx < ALL_LESSONS.length - 1 ? ALL_LESSONS[idx + 1] : undefined,
  };
}
