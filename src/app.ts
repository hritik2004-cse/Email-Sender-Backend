import express from "express";
import emailSenderRouter from "./routes/email-sender.routes.js";
import requestLogger from "./middleware/request-logger.middleware.js";

export const app = express();
app.use(express.json());

app.use(requestLogger);
app.use("/", emailSenderRouter);

app.get("/", (_req, res) => {
  res.setHeader("Content-Type", "application/json");
  try {
    return res
      .status(200)
      .json({ success: true, message: "App is running well." });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Internal server error" });
  }
});
