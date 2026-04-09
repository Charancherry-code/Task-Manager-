import { useEffect, useMemo, useState } from "react";

const normalizeTask = (task) => ({
  ...task,
  completed: task.completed === true || task.completed === "true",
});

function App() {
  const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL || "http://localhost:3001";

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeTaskId, setActiveTaskId] = useState(null);
  const [filter, setFilter] = useState("all");
  const [error, setError] = useState("");

  const pendingTasks = useMemo(
    () => tasks.filter((task) => !task.completed).length,
    [tasks],
  );

  const completedTasks = tasks.length - pendingTasks;

  const filteredTasks = useMemo(() => {
    if (filter === "pending") {
      return tasks.filter((task) => !task.completed);
    }

    if (filter === "completed") {
      return tasks.filter((task) => task.completed);
    }

    return tasks;
  }, [tasks, filter]);

  const fetchTasks = async () => {
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_BASE_URL}/tasks`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to load tasks.");
      }

      setTasks((data.data || []).map(normalizeTask));
    } catch (err) {
      setError(err.message || "Failed to load tasks.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleAddTask = async (event) => {
    event.preventDefault();
    if (!title.trim()) {
      setError("Task title is required.");
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      const response = await fetch(`${API_BASE_URL}/tasks`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title: title.trim() }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to create task.");
      }

      setTasks((prevTasks) => [normalizeTask(data.data), ...prevTasks]);
      setTitle("");
    } catch (err) {
      setError(err.message || "Failed to create task.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleToggleTask = async (task) => {
    setActiveTaskId(task.id);
    setError("");

    try {
      const response = await fetch(`${API_BASE_URL}/tasks/${task.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ completed: !task.completed }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to update task.");
      }

      setTasks((prevTasks) =>
        prevTasks.map((item) =>
          item.id === task.id ? normalizeTask(data.data) : item,
        ),
      );
    } catch (err) {
      setError(err.message || "Failed to update task.");
    } finally {
      setActiveTaskId(null);
    }
  };

  const handleDeleteTask = async (taskId) => {
    setActiveTaskId(taskId);
    setError("");

    try {
      const response = await fetch(`${API_BASE_URL}/tasks/${taskId}`, {
        method: "DELETE",
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to delete task.");
      }

      setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
    } catch (err) {
      setError(err.message || "Failed to delete task.");
    } finally {
      setActiveTaskId(null);
    }
  };

  return (
    <main className="app-shell">
      <section className="card">
        <h1>Task Manager</h1>
        <p className="subtitle">Create, track, and complete tasks.</p>

        <form onSubmit={handleAddTask} className="task-form">
          <input
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Add a new task"
            disabled={isSubmitting}
            aria-label="Task title"
          />
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Adding..." : "Add Task"}
          </button>
        </form>

        <div className="meta">
          <span>{pendingTasks} pending</span>
          <span>{completedTasks} completed</span>
        </div>

        <div className="filters" role="group" aria-label="Filter tasks">
          <button
            className={filter === "all" ? "filter-btn active" : "filter-btn"}
            onClick={() => setFilter("all")}
            type="button"
          >
            All
          </button>
          <button
            className={
              filter === "pending" ? "filter-btn active" : "filter-btn"
            }
            onClick={() => setFilter("pending")}
            type="button"
          >
            Pending
          </button>
          <button
            className={
              filter === "completed" ? "filter-btn active" : "filter-btn"
            }
            onClick={() => setFilter("completed")}
            type="button"
          >
            Completed
          </button>
        </div>

        {error ? <p className="message error">{error}</p> : null}
        {isLoading ? <p className="message">Loading tasks...</p> : null}

        {!isLoading && tasks.length === 0 ? (
          <p className="message">No tasks yet. Add your first one.</p>
        ) : null}

        {!isLoading && tasks.length > 0 && filteredTasks.length === 0 ? (
          <p className="message">No tasks match the selected filter.</p>
        ) : null}

        {!isLoading && filteredTasks.length > 0 ? (
          <ul className="task-list">
            {filteredTasks.map((task) => (
              <li key={task.id} className={task.completed ? "done" : ""}>
                <label>
                  <input
                    type="checkbox"
                    checked={task.completed}
                    disabled={activeTaskId === task.id}
                    onChange={() => handleToggleTask(task)}
                  />
                  <span>{task.title}</span>
                </label>
                <div className="actions">
                  <button
                    className="delete-btn"
                    onClick={() => handleDeleteTask(task.id)}
                    disabled={activeTaskId === task.id}
                    aria-label={`Delete task: ${task.title}`}
                    type="button"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        ) : null}
      </section>
    </main>
  );
}

export default App;
