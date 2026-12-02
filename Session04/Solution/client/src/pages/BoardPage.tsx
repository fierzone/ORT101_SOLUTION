import { useEffect, useState } from "react";
import {
  createTask,
  deleteTask,
  fetchTasks,
  moveTaskStatus,
  updateTask,
  type Task,
  type TaskInput,
  type TaskPriority,
  type TaskStatus,
} from "../api/tasks";
import { TaskForm } from "../components/TaskForm";

const COLUMNS: { key: TaskStatus; label: string }[] = [
  { key: "todo", label: "To Do" },
  { key: "in_progress", label: "In Progress" },
  { key: "done", label: "Done" },
];

export function BoardPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [statusFilter, setStatusFilter] = useState<TaskStatus | "">("");
  const [priorityFilter, setPriorityFilter] = useState<TaskPriority | "">("");
  const [searchQuery, setSearchQuery] = useState("");
  const [assigneeFilter, setAssigneeFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);

  async function loadTasks(
    status = statusFilter,
    priority = priorityFilter,
    q = searchQuery,
    assignee = assigneeFilter
  ) {
    try {
      setError(null);
      const data = await fetchTasks({ status, priority, q, assignee });
      setTasks(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load tasks");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadTasks(statusFilter, priorityFilter, searchQuery, assigneeFilter);
  }, [statusFilter, priorityFilter, searchQuery, assigneeFilter]);

  async function handleCreate(input: TaskInput) {
    await createTask(input);
    await loadTasks();
  }

  async function handleUpdate(id: number, input: TaskInput) {
    await updateTask(id, input);
    setEditingId(null);
    await loadTasks();
  }

  async function handleMove(id: number, status: TaskStatus) {
    await moveTaskStatus(id, status);
    await loadTasks();
  }

  async function handleDelete(id: number) {
    await deleteTask(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <main className="page">
      <header className="header">
        <h1>Team Board</h1>
        <span>{tasks.length} tasks</span>
      </header>

      <section className="card" aria-label="Create task">
        <h2>New Task</h2>
        <TaskForm submitLabel="Add Task" onSubmit={handleCreate} />
      </section>

      <section className="card filter-bar" aria-label="Filter tasks">
        <label>
          Filter by Status
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as TaskStatus | "")}
          >
            <option value="">All Statuses</option>
            <option value="todo">To Do</option>
            <option value="in_progress">In Progress</option>
            <option value="done">Done</option>
          </select>
        </label>
        <label>
          Filter by Priority
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value as TaskPriority | "")}
          >
            <option value="">All Priorities</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </label>
        <label>
          Search
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search title or description"
          />
        </label>
        <label>
          Filter by Assignee
          <input
            type="text"
            value={assigneeFilter}
            onChange={(e) => setAssigneeFilter(e.target.value)}
            placeholder="e.g. Alex"
          />
        </label>
      </section>

      {error && (
        <div role="alert" className="error">
          {error}
        </div>
      )}

      {loading ? (
        <p>Loading tasks...</p>
      ) : (
        <section className="columns" aria-label="Board columns">
          {COLUMNS.map((col) => {
            const colTasks = tasks.filter((t) => t.status === col.key);
            return (
              <div key={col.key} className="column" aria-label={col.label}>
                <h2>
                  {col.label} ({colTasks.length})
                </h2>
                {colTasks.length === 0 ? (
                  <p className="empty">No tasks</p>
                ) : (
                  colTasks.map((task) => (
                    <article key={task.id} className="card">
                      {editingId === task.id ? (
                        <TaskForm
                          initial={task}
                          submitLabel="Save Changes"
                          onSubmit={(input) => handleUpdate(task.id, input)}
                          onCancel={() => setEditingId(null)}
                        />
                      ) : (
                        <>
                          <h3>{task.title}</h3>
                          {task.description && <p>{task.description}</p>}
                          <div className="task-meta">
                            <span className="badge">Priority: {task.priority}</span>
                            {task.assignee && <span className="badge">Assignee: {task.assignee}</span>}
                          </div>
                          <div className="actions">
                            {COLUMNS.filter((c) => c.key !== task.status).map((target) => (
                              <button
                                key={target.key}
                                type="button"
                                onClick={() => void handleMove(task.id, target.key)}
                              >
                                Move to {target.label}
                              </button>
                            ))}
                            <button type="button" onClick={() => setEditingId(task.id)}>
                              Edit
                            </button>
                            <button
                              type="button"
                              className="danger"
                              onClick={() => void handleDelete(task.id)}
                            >
                              Delete
                            </button>
                          </div>
                        </>
                      )}
                    </article>
                  ))
                )}
              </div>
            );
          })}
        </section>
      )}
    </main>
  );
}
