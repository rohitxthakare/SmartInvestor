import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/mongodb.js";
import errorMiddleware, { notFound } from "./middleware/errorMiddleware.js";
import oppRouter from "./routes/oppRoute.js";
import assistantRouter from "./routes/assistantRoute.js";
import seed from "./seed.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT;

connectDB();
seed();

// Middleware
app.use(express.json());
app.use(
    cors({
        origin: process.env.CLIENT_URL
    })
);

// Routes
app.use("/api/opps", oppRouter);
app.use("/api/assistant", assistantRouter);

app.get("/", (_req, res) => {
    res.send("API is running...");
});

// Middleware
app.use(notFound);
app.use(errorMiddleware);

// Start server
if (process.env.NODE_ENV !== "production") {
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });
}

export default app;