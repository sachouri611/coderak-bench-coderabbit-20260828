const providerModule = "../providers/task-patterns.mjs";
export async function classifyDynamicViaConstant(title) {
  const { TASK_PATTERNS } = await import(providerModule);
  return TASK_PATTERNS.find(({ pattern }) => pattern.test(title))?.kind ?? "other";
}