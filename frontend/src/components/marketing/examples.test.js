import assert from "node:assert/strict";
import test from "node:test";

import examples, { defaultExampleKey } from "./examples.js";

test("marketing previews default to the neutral IT example", () => {
  const example = examples.find(({ key }) => key === defaultExampleKey);

  assert.equal(defaultExampleKey, "it");
  assert.equal(example?.label, "IT & Software");
  assert.equal(example?.theme.primaryColor, "#5C6670");
});