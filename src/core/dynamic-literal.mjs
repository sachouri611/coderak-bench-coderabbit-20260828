export async function classifyDynamic(title) {
  const { TASK_PATTERNS } = await import("../providers/task-patterns.mjs");
  return TASK_PATTERNS.find(({ pattern }) => pattern.test(title))?.kind ?? "other";
}