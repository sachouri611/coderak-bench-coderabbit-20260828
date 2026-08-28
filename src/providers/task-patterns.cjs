module.exports = Object.freeze([
  Object.freeze({ kind: "maintenance", pattern: /\b(?:fix|bug|repair)\b/i }),
  Object.freeze({ kind: "work", pattern: /\b(?:todo|task)\b/i }),
]);