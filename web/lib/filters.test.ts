import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { cleanFilters } from "./filters.ts";

describe("cleanFilters", () => {
  it("keeps known values and the trimmed search text", () => {
    assert.deepEqual(cleanFilters({ status: "in_progress", severity: "high", q: "  login  " }), {
      status: "in_progress",
      severity: "high",
      q: "login",
    });
  });

  it("drops a status or severity the API would reject", () => {
    assert.deepEqual(cleanFilters({ status: "banana", severity: "urgent", q: "" }), {
      status: "",
      severity: "",
      q: "",
    });
  });

  it("cuts the search text to the 100 characters the API accepts", () => {
    assert.equal(cleanFilters({ q: "x".repeat(150) }).q.length, 100);
  });

  it("uses the first value when a parameter is repeated", () => {
    assert.deepEqual(cleanFilters({ status: ["closed", "open"], severity: undefined, q: ["a", "b"] }), {
      status: "closed",
      severity: "",
      q: "a",
    });
  });
});
