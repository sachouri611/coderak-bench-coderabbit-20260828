import test from "node:test";
import assert from "node:assert/strict";
import { classifyTask } from "../src/core/classify.mjs";

test("classifies maintenance work", async () => {
  assert.equal(await classifyTask("fix login bug"), "maintenance");
});

test("classifies planned work", async () => {
  assert.equal(await classifyTask("TODO update cache"), "work");
});

test("classifies features", async () => {
  assert.equal(await classifyTask("feat add exports"), "feature");
});

test("classifies documentation", async () => {
  assert.equal(await classifyTask("docs readme refresh"), "docs");
});

test("falls back for unrelated text", async () => {
  assert.equal(await classifyTask("routine cleanup"), "other");
});