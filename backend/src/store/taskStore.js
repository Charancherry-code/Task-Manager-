const { randomUUID } = require("crypto");
const tasks = [];

const getAllTasks = () => {
  return [...tasks].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
};

const createTask = (title) => {
  const task = {
    id: randomUUID(),
    title,
    completed: false,
    createdAt: new Date().toISOString(),
  };

  tasks.push(task);
  return task;
};

const updateTask = (id, updates) => {
  const task = tasks.find((item) => item.id === id);
  if (!task) {
    return null;
  }

  if (Object.prototype.hasOwnProperty.call(updates, "completed")) {
    task.completed = updates.completed;
  }

  if (Object.prototype.hasOwnProperty.call(updates, "title")) {
    task.title = updates.title;
  }

  return task;
};

const deleteTask = (id) => {
  const index = tasks.findIndex((item) => item.id === id);
  if (index < 0) {
    return false;
  }

  tasks.splice(index, 1);
  return true;
};

const clearTasks = () => {
  tasks.length = 0;
};

module.exports = {
  getAllTasks,
  createTask,
  updateTask,
  deleteTask,
  clearTasks,
};
