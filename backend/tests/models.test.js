import test from "node:test";
import assert from "node:assert/strict";

import SiteVisit from "../models/SiteVisit.js";

// The database is changed only when somebody uses the feature, never by
// starting the server.
for (const model of [SiteVisit]) {
  test(`${model.modelName} creates nothing when the server starts`, async (t) => {
    const createCollection = t.mock.method(
      model, "createCollection", async () => {}
    );

    const createIndexes = t.mock.method(
      model.collection, "createIndex", async () => {}
    );

    assert.equal(model.schema.options.autoCreate, false);
    assert.equal(model.schema.options.autoIndex, false);

    // init() is what mongoose runs for every model on its own
    model.$init = null;
    await model.init();

    assert.equal(createCollection.mock.callCount(), 0);
    assert.equal(createIndexes.mock.callCount(), 0);
  });

  test(`${model.modelName} has indexes for the owner and the website`, () => {
    const fields = model.schema.indexes().map(([keys]) => Object.keys(keys)[0]);

    assert.deepEqual(fields.sort(), ["businessProfileId", "userId"]);
  });
}
