import express from "express";
import eventController from "../controllers/event.controller.js";
import { validateEventId } from "../middlewares/event.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import {
  createEventSchema,
  patchEventSchema,
  eventQuerySchema,
} from "../schemas/event.schema.js";

const router = express.Router();

router.get(
  "/",
  validate(eventQuerySchema, "query"),
  eventController.getAllEvents,
);
router.get("/:id", validateEventId, eventController.getEventByID);

router.post("/", validate(createEventSchema), eventController.createEvent);

router.put(
  "/:id",
  validate(createEventSchema),
  validateEventId,
  eventController.updateEvent,
);

router.patch(
  "/:id",
  validateEventId,
  validate(patchEventSchema),
  eventController.patchEvent,
);

router.delete("/:id", validateEventId, eventController.deleteEvent);

export default router;
