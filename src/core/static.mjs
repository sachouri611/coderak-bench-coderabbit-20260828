import { TASK_PATTERNS } from "../providers/task-patterns.mjs";
export function classifyStatic(title) {
  return TASK_PATTERNS.find(({ pattern }) => pattern.test(title))?.kind ?? "other";
}