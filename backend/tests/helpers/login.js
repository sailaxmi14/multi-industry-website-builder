import { randomBytes } from "node:crypto";

import generateToken from "../../utils/generateToken.js";

export const userId = "111111111111111111111111";
export const otherUserId = "222222222222222222222222";
export const websiteId = "333333333333333333333333";

// Every test file runs in its own process, so this never reaches another one.
process.env.JWT_SECRET = randomBytes(32).toString("hex");

export const bearer = (id = userId) => `Bearer ${generateToken(id)}`;

// Stands in for a mongoose query: every step returns the query itself
export const query = (result) => {
  const steps = {};

  for (const step of ["select", "sort", "limit"]) {
    steps[step] = () => steps;
  }

  steps.lean = async () => result;
  steps.then = (...handlers) => Promise.resolve(result).then(...handlers);

  return steps;
};
