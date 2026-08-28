import { TASK_PATTERNS } from "./task-patterns.mjs";

/**
 * Classifies a task based on its title by matching against predefined patterns.
 *
 * @param {string} title - The task title to classify
 * @returns {Promise<string>} The task kind (e.g., "maintenance", "work", "feature", "docs") or "other" if no pattern matches
 */
export async function classifyTask(title) {
  const match = TASK_PATTERNS.find(({ pattern }) => pattern.test(title));
  return match?.kind ?? "other";
}