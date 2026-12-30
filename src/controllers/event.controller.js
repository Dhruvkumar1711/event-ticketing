import eventService from "../services/event.service.js";
import AppError from "../utils/AppError.js";

const getAllEvents = (req, res) => {
  const minSeats = req.query.minSeats;
  if (minSeats === undefined) {
    return res.status(200).json(eventService.getAllEvents());
  }
  const seats = Number(minSeats);
  if (!Number.isInteger(seats) || seats < 0) {
    return res.status(400).json({
      message: "Invalid minimum seat",
    });
  }
  const filteredEvents = eventService.getAllEvents(seats);
  return res.status(200).json(filteredEvents);
};

const getEventByID = (req, res, next) => {
  const event = eventService.findEventById(req.eventId);

  if (!event) {
    return next(new AppError("Event not found", 404));
  }
  return res.status(200).json(event);
};

const createEvent = (req, res) => {
  const { name, seats } = req.validatedBody;

  const createdEvent = eventService.createEvent(name, seats);

  return res.status(201).json(createdEvent);
};
const updateEvent = (req, res, next) => {
  const { name, seats } = req.validatedBody;

  const updatedEvent = eventService.updateEvent(req.eventId, name, seats);

  if (updatedEvent === undefined) {
    return next(new AppError("Event is missing", 404));
  }
  return res.status(200).json({
    data: updatedEvent,
    message: "event updated successfully",
  });
};
const patchEvent = (req, res, next) => {
  const updatedEvent = eventService.patchEvent(req.eventId, req.validatedBody);

  if (updatedEvent === undefined) {
    return next(new AppError("Event not found", 404));
  }

  return res.status(200).json({
    event: updatedEvent,
    message: "updated successfully",
  });
};
const deleteEvent = (req, res, next) => {
  const deletedEvent = eventService.deleteEvent(req.eventId);

  if (deletedEvent) {
    return res.status(204).send();
  }
  return next(new AppError("Event not found", 404));
};

export default {
  getAllEvents,
  getEventByID,
  createEvent,
  updateEvent,
  patchEvent,
  deleteEvent,
};
