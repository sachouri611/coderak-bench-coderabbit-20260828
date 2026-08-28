export const TASK_PATTERNS = Object.freeze([
  Object.freeze({ kind: "maintenance", pattern: /\b(?:fix|bug|repair)\b/i }),
  Object.freeze({ kind: "work", pattern: /\b(?:todo|task)\b/i }),
  Object.freeze({ kind: "feature", pattern: /\b(?:feat|feature|add)\b/i }),
  Object.freeze({ kind: "docs", pattern: /\b(?:docs?|readme)\b/i }),
]);