
import { useEffect, useState } from "react";

import API from "../api/axios";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";
import { useAuth } from "../context/AuthContext";

import {
  Plus,
  ListTodo,
  Clock,
  CheckCircle,
  Activity,
  Search,
  X,
} from "lucide-react";

const Dashboard = () => {
  const { user } = useAuth();

  const [tasks, setTasks] = useState([]);

  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    "in-progress": 0,
    completed: 0,
  });

  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [search, setSearch] = useState("");

  const [selectedTask, setSelectedTask] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // FETCH TASKS
  const fetchTasks = async () => {
    try {
      setLoading(true);

      const params = {};

      if (statusFilter !== "all") {
        params.status = statusFilter;
      }

      if (priorityFilter !== "all") {
        params.priority = priorityFilter;
      }

      if (search.trim()) {
        params.search = search.trim();
      }

      const response = await API.get("/tasks", {
        params,
      });

      setTasks(response.data.tasks);
      setError("");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load tasks"
      );
    } finally {
      setLoading(false);
    }
  };

  // FETCH STATISTICS
  const fetchStats = async () => {
    try {
      const response = await API.get("/tasks/stats");
      setStats(response.data.stats);
    } catch (err) {
      console.error("Unable to fetch statistics", err);
    }
  };

  // INITIAL FETCH AND FILTER CHANGES
  useEffect(() => {
    fetchTasks();
  }, [statusFilter, priorityFilter, search]);

  useEffect(() => {
    fetchStats();
  }, []);

  // CREATE OR UPDATE TASK
  const handleSubmit = async (data) => {
    try {
      if (selectedTask) {
        await API.put(
          `/tasks/${selectedTask._id}`,
          data
        );
      } else {
        await API.post("/tasks", data);
      }

      setShowForm(false);
      setSelectedTask(null);

      await Promise.all([
        fetchTasks(),
        fetchStats(),
      ]);
    } catch (err) {
      throw new Error(
        err.response?.data?.message || "Unable to save task"
      );
    }
  };

  // DELETE TASK
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/tasks/${id}`);

      await Promise.all([
        fetchTasks(),
        fetchStats(),
      ]);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to delete task"
      );
    }
  };

  // UPDATE STATUS
  const handleStatusChange = async (id, status) => {
    try {
      await API.put(`/tasks/${id}`, {
        status,
      });

      await Promise.all([
        fetchTasks(),
        fetchStats(),
      ]);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to update status"
      );
    }
  };

  // EDIT TASK
  const handleEdit = (task) => {
    setSelectedTask(task);
    setShowForm(true);
  };

  // OPEN CREATE FORM
  const handleCreate = () => {
    setSelectedTask(null);
    setShowForm(true);
  };

  // CLOSE FORM
  const handleCloseForm = () => {
    setSelectedTask(null);
    setShowForm(false);
  };

  // CLEAR FILTERS
  const clearFilters = () => {
    setStatusFilter("all");
    setPriorityFilter("all");
    setSearch("");
  };

  const hasFilters =
    statusFilter !== "all" ||
    priorityFilter !== "all" ||
    search !== "";

  return (
    <div className="dashboard">

      {/* HEADER */}
      <div className="dashboard-header">
        <div>
          <h1>Welcome, {user?.name}!</h1>
          <p>Manage and track all your tasks in one place.</p>
        </div>

        <button
          className="add-task-btn"
          onClick={handleCreate}
        >
          <Plus size={19} />
          Add New Task
        </button>
      </div>

      {/* STATISTICS */}
      <div className="stats-grid">

        <div className="stat-card total-card">
          <div className="stat-icon">
            <ListTodo size={24} />
          </div>

          <div>
            <p>Total Tasks</p>
            <h2>{stats.total}</h2>
          </div>
        </div>

        <div className="stat-card pending-card">
          <div className="stat-icon">
            <Clock size={24} />
          </div>

          <div>
            <p>Pending</p>
            <h2>{stats.pending}</h2>
          </div>
        </div>

        <div className="stat-card progress-card">
          <div className="stat-icon">
            <Activity size={24} />
          </div>

          <div>
            <p>In Progress</p>
            <h2>{stats["in-progress"]}</h2>
          </div>
        </div>

        <div className="stat-card completed-card">
          <div className="stat-icon">
            <CheckCircle size={24} />
          </div>

          <div>
            <p>Completed</p>
            <h2>{stats.completed}</h2>
          </div>
        </div>

      </div>

      {/* TASK FORM */}
      {showForm && (
        <TaskForm
          selectedTask={selectedTask}
          onSubmit={handleSubmit}
          onCancel={handleCloseForm}
        />
      )}

      {/* TASK SECTION */}
      <div className="task-section">

        <div className="task-section-header">
          <div>
            <h2>My Tasks</h2>
            <p>View and manage your tasks</p>
          </div>
        </div>

        {/* SEARCH AND FILTERS */}
        <div className="filter-section">

          <div className="search-box">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search tasks by title..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>

          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
          >
            <option value="all">All Priorities</option>
            <option value="low">Low Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="high">High Priority</option>
          </select>

          {hasFilters && (
            <button
              className="clear-filter-btn"
              onClick={clearFilters}
            >
              <X size={16} />
              Clear
            </button>
          )}

        </div>

        {/* ERROR */}
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {/* TASK LIST */}
        {loading ? (
          <div className="empty-state">
            Loading tasks...
          </div>
        ) : tasks.length === 0 ? (
          <div className="empty-state">
            <ListTodo size={45} />

            <h3>No Tasks Found</h3>

            <p>
              {hasFilters
                ? "Try changing your filters or search."
                : "You haven't created any tasks yet."}
            </p>

            {!hasFilters && (
              <button
                className="add-task-btn"
                onClick={handleCreate}
              >
                <Plus size={18} />
                Create Your First Task
              </button>
            )}
          </div>
        ) : (
          <div className="task-grid">
            {tasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onStatusChange={handleStatusChange}
              />
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default Dashboard;
