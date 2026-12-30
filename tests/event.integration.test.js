import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import events from "../src/events.js";
import app from "../src/app.js";

const originalEvents = structuredClone(events);

beforeEach(() => {
  events.length = 0;
  events.push(...structuredClone(originalEvents));
});

test("GET /events should return all events", async () => {
  const response = await request(app).get("/events");
  assert.equal(response.status, 200);
  assert.equal(response.body.length, 3);
});

test("GET /events/2 should return Tech Fest", async () => {
  const response = await request(app).get("/events/2");

  assert.equal(response.status, 200);
  assert.equal(response.body.id, 2);
  assert.equal(response.body.name, "Tech Fest");
  assert.equal(response.body.seats, 50);
});

test("GET /events/99 should return event not found", async () => {
  const response = await request(app).get("/events/99");

  assert.equal(response.status, 404);
  assert.equal(response.body.message, "Event not found");
});

test("GET /events/abc should return invalid event id", async () => {
  const response = await request(app).get("/events/abc");

  assert.equal(response.status, 400);
  assert.equal(response.body.message, "Invalid event ID");
});

test("POST /events should create a new evernt ", async () => {
  const response = await request(app).post("/events").send({
    name: " Hackathon ",
    seats: 100,
  });

  assert.equal(response.status, 201);
  assert.equal(response.body.name, "Hackathon");
  assert.equal(response.body.seats, 100);
  assert.ok(Number.isInteger(response.body.id));
});

test("POST /events should reject empty event name", async () => {
  const response = await request(app)
    .post("/events")
    .send({ name: "", seats: 100 });

  assert.equal(response.status, 400);
  assert.equal(response.body.message, "Validation failed");
  assert.equal(response.body.errors[0].path[0], "name");
});

test("POST /events should reject negative seats", async () => {
  const response = await request(app)
    .post("/events")
    .send({ name: "Hackathon", seats: -5 });

  assert.equal(response.status, 400);
  assert.equal(response.body.message, "Validation failed");
  assert.equal(response.body.errors[0].path[0], "seats");
});

test("DELETE /events/2 should remove the event", async () => {
  const response = await request(app).delete("/events/2");

  assert.equal(response.status, 204);

  const res = await request(app).get("/events/2");

  assert.equal(res.status, 404);
});

test("PATCH /events/2 should update the given event", async () => {
  const response = await request(app).patch("/events/2").send({ seats: 200 });

  assert.equal(response.status, 200);
  assert.deepEqual(response.body.event, {
    id: 2,
    name: "Tech Fest",
    seats: 200,
  });
});

test("PUT /events/2 should update the whole event", async () => {
  const response = await request(app).put("/events/2").send({
    name: "Tech fest 2026",
    seats: 250,
  });

  assert.equal(response.status, 200);
  assert.deepEqual(response.body.data, {
    id: 2,
    name: "Tech fest 2026",
    seats: 250,
  });

  const updated = await request(app).get("/events/2");

  assert.deepEqual(updated.body, {
    id: 2,
    name: "Tech fest 2026",
    seats: 250,
  });
});

test("PUT /events/2 should reject missing name", async () => {
  const response = await request(app).put("/events/2").send({ seats: 250 });

  assert.equal(response.status, 400);
  assert.equal(response.body.message, "Validation failed");
  assert.equal(response.body.errors[0].path[0], "name");
});

test("GET /unknown-route should return 404 status code", async () => {
  const response = await request(app).get("/unknown-route");

  assert.equal(response.body.success, false);
  assert.equal(response.body.message, "Route GET /unknown-route not found");
});

test("GET /events should support case-insensitive search", async () => {
  const response = await request(app).get("/events").query({ search: "TECH" });

  assert.equal(response.status, 200);
  assert.equal(response.body.length, 1);
  assert.equal(response.body[0].name, "Tech Fest");
});

test("GET /events should filter with search and minSeats", async () => {
  const response = await request(app)
    .get("/events")
    .query({ search: "tech", minSeats: 40 });

  assert.equal(response.status, 200);
  assert.deepEqual(response.body, [
    {
      id: 2,
      name: "Tech Fest",
      seats: 50,
    },
  ]);
});

test("GET /events should return empty", async () => {
  const response = await request(app).get("/events").query({
    search: "tech",
    minSeats: 60,
  });

  assert.equal(response.status, 200);
  assert.deepEqual(response.body, []);
});

test("Get /events should reject an empty search", async () => {
  const response = await request(app).get("/events").query({
    search: "",
  });

  assert.equal(response.status, 400);
  assert.equal(response.body.message, "Validation failed");
  assert.equal(response.body.errors[0].path[0], "search");
});

test("Get /events should reject negative seat", async () => {
  const response = await request(app).get("/events").query({
    minSeats: -5,
  });

  assert.equal(response.status, 400);
  assert.equal(response.body.message, "Validation failed");
  assert.equal(response.body.errors[0].path[0], "minSeats");
});

test("Get /events should validate return all events when minSeats is zero", async () => {
  const response = await request(app).get("/events").query({
    minSeats: 0,
  });

  assert.equal(response.status, 200);
  assert.equal(response.body.length, 3);
});

test("Get /events should reject the empty minSeats", async () => {
  const response = await request(app).get("/events").query({
    minSeats: "",
  });

  assert.equal(response.status, 400);
  assert.equal(response.body.message, "Validation failed");
  assert.deepEqual(response.body.errors[0].path[0], "minSeats");
});

test("Get /events should reject the whitespace-only minSeats", async () => {
  const response = await request(app).get("/events").query({
    minSeats: " ",
  });

  assert.equal(response.status, 400);
  assert.equal(response.body.message, "Validation failed");
  assert.deepEqual(response.body.errors[0].path[0], "minSeats");
});
