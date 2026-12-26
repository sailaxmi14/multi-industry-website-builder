import { beforeEach } from "node:test";
import User from "../../models/User.js";

// Protected-route suites use a harmless in-memory account lookup by default.
beforeEach((context) => {
  context.mock.method(User, "exists", async ({ _id }) => ({ _id }));
});