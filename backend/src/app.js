const cors = require("cors");
const express = require("express");
const taskRoutes = require("./routes/tasks");

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);
app.use(express.json());

app.get("/health", (req, res) => {
  return res.status(200).json({ success: true, message: "Server is healthy." });
});

app.use("/tasks", taskRoutes);

app.use((req, res) => {
  return res.status(404).json({
    success: false,
    error: "Route not found.",
  });
});

app.use((err, req, res, next) => {
  console.error(err);
  return res.status(500).json({
    success: false,
    error: "Internal server error.",
  });
});

module.exports = app;
