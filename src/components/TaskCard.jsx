
import {
  Pencil,
  Trash2,
  CalendarDays,
  Flag,
} from "lucide-react";

const TaskCard = ({
  task,
  onEdit,
  onDelete,
  onStatusChange,
}) => {
  const formatDate = (date) => {
    if (!date) return "Unknown";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="task-card">

      <div className="task-card-header">
        <div>
          <h3>{task.title}</h3>

          <p className="task-description">
            {task.description || "No description provided"}
          </p>
        </div>

        <div className="task-actions">
          <button
            className="edit-btn"
            title="Edit task"
            onClick={() => onEdit(task)}
          >
            <Pencil size={17} />
          </button>

          <button
            className="delete-btn"
            title="Delete task"
            onClick={() => onDelete(task._id)}
          >
            <Trash2 size={17} />
          </button>
        </div>
      </div>

      <div className="task-meta">

        <span className={`priority-badge ${task.priority}`}>
          <Flag size={14} />
          {task.priority?.toUpperCase() || "MEDIUM"}
        </span>

        <span className={`status-badge ${task.status}`}>
          {task.status === "in-progress"
            ? "IN PROGRESS"
            : task.status?.toUpperCase()}
        </span>

      </div>

      <div className="task-card-footer">

        <div className="created-date">
          <CalendarDays size={15} />
          {formatDate(task.createdAt)}
        </div>

        <select
          className="status-select"
          value={task.status}
          onChange={(e) =>
            onStatusChange(task._id, e.target.value)
          }
        >
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>

      </div>

    </div>
  );
};

export default TaskCard;
