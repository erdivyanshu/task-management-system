//connect routes

import express from "express";
import cors from "cors";
import authRoutes from "./modules/auth/auth.routes";
import taskRoutes from "./routes/task.route";
const app = express();

// app.use(cors());
app.use(express.json());


app.use(
  cors({
    origin: "*", // or your frontend URL
    methods: "GET,POST,PUT,DELETE",
    allowedHeaders: "Content-Type,Authorization",
  })
);
// Routes
app.use("/auth", authRoutes);
app.use("/tasks", taskRoutes);

export default app;
