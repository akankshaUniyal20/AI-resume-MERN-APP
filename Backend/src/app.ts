import express, { Express } from "express";
import cookieParser from "cookie-parser";
import cors from "cors";

import authRouter from "./routes/auth.routes";
import interviewRouter from "./routes/interview.routes";

const app: Express = express();

app.use(express.json());

app.use(cookieParser());

app.use(
  cors({
    origin:
      process.env.NODE_ENV === "production"
        ? "https://ai-resume-pilot.vercel.app"
        : "http://localhost:5173",
    credentials: true,
  }),
);

/* using all the routes here */

app.use("/api/auth", authRouter);
app.use("/api/interview", interviewRouter);

export default app;
