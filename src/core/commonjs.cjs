const TASK_PATTERNS = require("../providers/task-patterns.cjs");
exports.classifyCommonJs = function classifyCommonJs(title) {
  const match = TASK_PATTERNS.find(({ pattern }) => pattern.test(title));
  return match ? match.kind : "other";
};