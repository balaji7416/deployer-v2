import { describe, it } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";

import app from "../src/api/app";

describe("GET /health", () => {
  it("shout return 200 when the API is healthy", async () => {
    const response = await request(app).get("/health");
    assert.equal(response.status, 200);
    assert.deepEqual(response.body, {
      status: "ok",
    });
  });
});
