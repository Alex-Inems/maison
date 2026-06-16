import express from "express";
import cors from "cors";
import helmet from "helmet";
import healthRouter from "./routes/health.js";
import catalogRouter from "./routes/catalog.js";
import styleDnaRouter from "./routes/styleDna.js";
import lookStudioRouter from "./routes/lookStudio.js";
import eventsRouter from "./routes/events.js";
import bookingsRouter from "./routes/bookings.js";
import contentRouter from "./routes/content.js";
import adminRouter from "./routes/admin.js";
import { errorHandler } from "./middleware/error.js";

const app = express();

const origin = process.env.CLIENT_URL ?? "http://localhost:3000";

app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));
app.use(cors({ origin, credentials: true }));
app.use(express.json({ limit: "1mb" }));

app.use("/health", healthRouter);
app.use("/api/catalog", catalogRouter);
app.use("/api/style-dna", styleDnaRouter);
app.use("/api/look-studio", lookStudioRouter);
app.use("/api/events", eventsRouter);
app.use("/api/bookings", bookingsRouter);
app.use("/api/content", contentRouter);
app.use("/api/admin", adminRouter);

app.use((_req, res) => {
    res.status(404).json({ error: "Not found" });
});

app.use(errorHandler);

export default app;
