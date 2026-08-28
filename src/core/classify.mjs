export async function classifyTask(title) {
  const { TASK_PATTERNS } = await import("../providers/task-patterns.mjs");
  const match = TASK_PATTERNS.find(({ pattern }) => pattern.test(title));
  return match?.kind ?? "other";
}
// C-FRESH-H2: inert byte probe
