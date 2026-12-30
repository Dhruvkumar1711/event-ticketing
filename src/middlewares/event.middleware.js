import { isPositiveInteger } from "../validators/event.validator.js";
import {
  createEventSchema,
  patchEventSchema,
} from "../schemas/event.schema.js";

export const validateEventId = (req, res, next) => {
  const id = Number(req.params.id);

  if (!isPositiveInteger(id)) {
    return res.status(400).json({
      message: "Invalid event ID",
    });
  }

  req.eventId = id;

  next();
};

export const validateEventBody = (req, res, next) => {
  const result = createEventSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      message: "Validation failed",
      errors: result.error.issues,
    });
  }

  req.validatedBody = result.data;

  next();
};

export const validatePatchEventBody = (req, res, next) => {
  const result = patchEventSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      message: "Validation failed",
      errors: result.error.issues,
    });
  }

  req.validatedBody = result.data;

  next();
};
