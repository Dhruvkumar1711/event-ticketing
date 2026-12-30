import { z } from "zod";

export const createEventSchema = z.object({
  name: z
    .string({ error: "Name must be a string" })
    .trim()
    .min(1, { error: "Event name is required" }),

  seats: z
    .int({ error: "Seats must be an integer" })
    .positive({ error: "Seats must be greater than zero" }),
});
export const patchEventSchema = createEventSchema
  .partial()
  .refine((data) => Object.keys(data).length !== 0, {
    error: "At least one field is required",
  });

export const eventQuerySchema = z.object({
  minSeats: z
    .string()
    .trim()
    .min(1)
    .regex(/^\d+$/, "Minimum seats must contain only digits")
    .pipe(z.coerce.number().int().nonnegative())
    .optional(),
  search: z.string().trim().min(1).optional(),
});
