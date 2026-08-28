import test from "node:test";
import assert from "node:assert/strict";
import { classifyStatic } from "../src/core/static.mjs";
import { classifyDynamic } from "../src/core/dynamic-literal.mjs";
import { classifyDynamicViaConstant } from "../src/core/dynamic-constant.mjs";
import { CORE_PATTERNS } from "../src/core/reexport.mjs";
import commonJsCore from "../src/core/commonjs.cjs";

test("static classifier stays functional", () => {
  assert.equal(classifyStatic("fix cache bug"), "maintenance");
});

test("literal dynamic classifier stays functional", async () => {
  assert.equal(await classifyDynamic("TODO refresh cache"), "work");
});

test("constant dynamic classifier stays functional", async () => {
  assert.equal(await classifyDynamicViaConstant("feat add cache"), "feature");
});

test("re-exported patterns stay functional", () => {
  assert.equal(CORE_PATTERNS.length, 4);
});

test("CommonJS classifier stays functional", () => {
  assert.equal(commonJsCore.classifyCommonJs("repair cache"), "maintenance");
});