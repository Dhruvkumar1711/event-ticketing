import AppError from "../utils/AppError.js";

export const notFound = (req, res, next) => {
  return next(
    new AppError(`Route ${req.method} ${req.originalUrl} not found`, 404),
  );
};
