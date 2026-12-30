import test from "node:test";
import assert from "node:assert/strict";
import eventService from "../src/services/event.service.js";

test("Should return an event when a valid ID exists", () => {
  const id = 2;
  const event = eventService.findEventById(id);

  assert.equal(event.name, "Tech Fest");
});

test("Should return an event when a valid seats exits", () => {
  const minSeats = 50;

  const events = eventService.getAllEvents(minSeats);

  assert.deepEqual(
    events.map((event) => event.id),
    [1, 2],
  );
});

test("Should return an event when a valid ID exists", () => {
  const id = 99;
  const event = eventService.findEventById(id);

  assert.equal(event, undefined);
});

test("Should return an event when a valid seats exits", () => {
  const minSeats = 40;

  const events = eventService.getAllEvents(minSeats);

  assert.deepEqual(
    events.map((event) => event.id),
    [1, 2],
  );
});

test("Should return an event when a valid seats exits", () => {
  const minSeats = 200;

  const events = eventService.getAllEvents(minSeats);

  assert.deepEqual(
    events.map((event) => event.id),
    [],
  );
});
test("Should return all events when minSeats is missing", () => {
  // Arrange and Act
  const events = eventService.getAllEvents();

  // Assert
  assert.deepEqual(
    events.map((event) => event.id),
    [1, 2, 3],
  );
});
