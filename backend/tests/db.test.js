import test from "node:test";
import assert from "node:assert/strict";
import dns from "node:dns";

import mongoose from "mongoose";

import connectDB from "../config/db.js";

const setup = (t, connect) => {
  const saved = { uri: process.env.MONGO_URI, name: process.env.DB_NAME };

  process.env.MONGO_URI = "mongodb+srv://cluster.example.invalid";
  process.env.DB_NAME = "test";

  t.after(() => {
    for (const [key, value] of [["MONGO_URI", saved.uri], ["DB_NAME", saved.name]]) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  });

  t.mock.method(console, "log", () => {});

  return {
    connect: t.mock.method(mongoose, "connect", connect),
    setServers: t.mock.method(dns, "setServers", () => {})
  };
};

const lookupError = (code) =>
  Object.assign(new Error(`querySrv ${code}`), { code, syscall: "querySrv" });

test("A refused DNS lookup is retried with public DNS servers", async (t) => {
  let calls = 0;
  const mocks = setup(t, async () => {
    calls += 1;
    if (calls === 1) throw lookupError("ECONNREFUSED");
  });

  await connectDB();

  assert.equal(mocks.connect.mock.callCount(), 2);
  assert.equal(mocks.setServers.mock.callCount(), 1);
});

test("DNS settings are left alone when the connection works", async (t) => {
  const mocks = setup(t, async () => {});

  await connectDB();

  assert.equal(mocks.connect.mock.callCount(), 1);
  assert.equal(mocks.setServers.mock.callCount(), 0);
});

test("Other connection errors are not retried", async (t) => {
  const mocks = setup(t, async () => {
    throw lookupError("ENOTFOUND");
  });

  await assert.rejects(connectDB(), { code: "ENOTFOUND" });

  assert.equal(mocks.connect.mock.callCount(), 1);
  assert.equal(mocks.setServers.mock.callCount(), 0);
});
