
import { useEffect, useState } from "react";

const initialForm = {
  title: "",
  description: "",
  priority: "medium",
  status: "pending",
};

const TaskForm = ({ selectedTask, onSubmit, onCancel }) => {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");

  useEffect(() => {
    if (selectedTask) {
      setForm({
        title: selectedTask.title || "",
        description: selectedTask.description || "",
        priority: selectedTask.priority || "medium",
        status: selectedTask.status || "pending",
      });
    } else {
      setForm(initialForm);
    }

    setError("");
  }, [selectedTask]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.title.trim()) {
      setError("Task title is required");
      return;
    }

    try {
      await onSubmit({
        ...form,
        title: form.title.trim(),
      });
    } catch (err) {
      setError(err.message || "Unable to save task");
    }
  };

  return (
    <div className="task-form-container">
      <form onSubmit={handleSubmit} className="task-form">

        <div className="form-header">
          <h2>
            {selectedTask ? "Edit Task" : "Create New Task"}
          </h2>
        </div>

        {error && (
          <div className="error-message">{error}</div>
        )}

        <label>Task Title *</label>

        <input
          type="text"
          name="title"
          placeholder="Enter task title"
          value={form.title}
          onChange={handleChange}
          required
        />

        <label>Description</label>

        <textarea
          name="description"
          placeholder="Enter task description"
          value={form.description}
          onChange={handleChange}
          rows="4"
        />

        <label>Priority</label>

        <select
          name="priority"
          value={form.priority}
          onChange={handleChange}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <label>Status</label>

        <select
          name="status"
          value={form.status}
          onChange={handleChange}
        >
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>

        <div className="form-actions">
          <button type="submit">
            {selectedTask ? "Update Task" : "Create Task"}
          </button>

          <button
            type="button"
            className="cancel-btn"
            onClick={onCancel}
          >
            Cancel
          </button>
        </div>

      </form>
    </div>
  );
};

export default TaskForm;
