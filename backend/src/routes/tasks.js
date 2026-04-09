const express = require("express");
const {
  createTask,
  deleteTask,
  getAllTasks,
  updateTask,
} = require("../store/taskStore");

const router = express.Router();

router.get("/", (req, res) => {
  return res.status(200).json({
    success: true,
    data: getAllTasks(),
  });
});

router.post("/", (req, res) => {
  const { title } = req.body;

  if (typeof title !== "string" || !title.trim()) {
    return res.status(400).json({
      success: false,
      error: "Title is required and must be a non-empty string.",
    });
  }

  const task = createTask(title.trim());

  return res.status(201).json({
    success: true,
    data: task,
  });
});

router.patch("/:id", (req, res) => {
  const { id } = req.params;
  const { completed, title } = req.body;
  const updates = {};

  if (completed !== undefined && typeof completed !== "boolean") {
    return res.status(400).json({
      success: false,
      error: "completed must be a boolean.",
    });
  }

  if (title !== undefined) {
    if (typeof title !== "string" || !title.trim()) {
      return res.status(400).json({
        success: false,
        error: "title must be a non-empty string.",
      });
    }

    updates.title = title.trim();
  }

  if (completed !== undefined) {
    updates.completed = completed;
  }

  if (Object.keys(updates).length === 0) {
    return res.status(400).json({
      success: false,
      error: "Provide at least one field to update: title or completed.",
    });
  }

  const updatedTask = updateTask(id, updates);

  if (!updatedTask) {
    return res.status(404).json({
      success: false,
      error: "Task not found.",
    });
  }

  return res.status(200).json({
    success: true,
    data: updatedTask,
  });
});

router.delete("/:id", (req, res) => {
  const { id } = req.params;
  const isDeleted = deleteTask(id);

  if (!isDeleted) {
    return res.status(404).json({
      success: false,
      error: "Task not found.",
    });
  }

  return res.status(200).json({
    success: true,
    message: "Task deleted successfully.",
  });
});

module.exports = router;
