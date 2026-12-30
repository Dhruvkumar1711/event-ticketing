import express from "express";
import eventRoutes from "./routes/event.routes.js";
import { notFound } from "./middlewares/notFound.middleware.js";
import { errorHandler } from "./middlewares/error.middleware.js";

const app = express();
app.use(express.json());

const maintenanceMode = process.env.MAINTENANCE_MODE === "true";

app.use((req, res, next) => {
  if (maintenanceMode) {
    return res.status(503).json({
      message: "Server is under maintenance",
    });
  }
  next();
});

app.use((req, res, next) => {
  console.log("New request received");
  next();
});

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});
app.get("/", (req, res) => {
  res.send("Welcome to Event Ticketing API");
});

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "healthy",
    message: "Server is running",
  });
});

app.get("/test-error", (req, res, next) => {
  next(new Error("Something went wrong"));
});
app.use("/events", eventRoutes);

app.use(notFound);

app.use(errorHandler);

export default app;
