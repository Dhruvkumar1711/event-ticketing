export const validate = (schema, source = "body") => {
  return (req, res, next) => {
    const result = schema.safeParse(req[source]);

    if (!result.success) {
      return res.status(400).json({
        message: "Validation failed",
        errors: result.error.issues,
      });
    }

    if (source === "body") {
      req.validatedBody = result.data;
    }

    if (source === "query") {
      req.validatedQuery = result.data;
    }

    if (source === "params") {
      req.validatedParams = result.data;
    }

    next();
  };
};
