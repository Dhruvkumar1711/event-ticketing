import events from "../events.js";

let nextId = Math.max(0, ...events.map((event) => event.id)) + 1;

const findEventById = (id) => {
  return events.find((event) => event.id === id);
};
const getAllEvents = (minSeats, search) => {
  let filteredEvents = events;
  if (minSeats !== undefined) {
    filteredEvents = filteredEvents.filter((event) => event.seats >= minSeats);
  }
  if (search !== undefined) {
    const normalizedSearch = search.trim().toLowerCase();
    filteredEvents = filteredEvents.filter((event) =>
      event.name.toLowerCase().includes(normalizedSearch),
    );
  }
  return filteredEvents;
};
const createEvent = (name, seats) => {
  const newEvent = {
    id: nextId++,
    name,
    seats,
  };
  events.push(newEvent);

  return newEvent;
};
const updateEvent = (id, name, seats) => {
  const index = events.findIndex((event) => event.id === id);

  if (index === -1) {
    return undefined;
  }

  events[index] = {
    id,
    name,
    seats,
  };
  return events[index];
};

const patchEvent = (id, updates) => {
  const index = events.findIndex((event) => event.id === id);

  if (index === -1) {
    return undefined;
  }
  events[index] = {
    ...events[index],
    ...updates,
  };
  return events[index];
};
const deleteEvent = (id) => {
  const index = events.findIndex((event) => event.id === id);
  if (index === -1) {
    return false;
  }
  events.splice(index, 1);

  return true;
};
export default {
  findEventById,
  getAllEvents,
  createEvent,
  updateEvent,
  patchEvent,
  deleteEvent,
};
