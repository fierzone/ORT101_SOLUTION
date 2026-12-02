import { useEffect, useState } from "react";
import { createTask, deleteTask, fetchTasks, updateTask, type Task, type TaskInput } from "../api/tasks";
import { TaskForm } from "../components/TaskForm";

export function BoardPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);

  async function loadTasks() {
    try {
      setError(null);
      const data = await fetchTasks();
      setTasks(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load tasks");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadTasks();
  }, []);

  async function handleCreate(input: TaskInput) {
    const created = await createTask(input);
    setTasks((prev) => [created, ...prev]);
  }

  async function handleUpdate(id: number, input: TaskInput) {
    const updated = await updateTask(id, input);
    setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
    setEditingId(null);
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

      {error && (
        <div role="alert" className="error">
          {error}
        </div>
      )}

      {loading ? (
        <p>Loading tasks...</p>
      ) : tasks.length === 0 ? (
        <p>No tasks yet. Create your first task above.</p>
      ) : (
        <section className="task-list" aria-label="Task list">
          {tasks.map((task) => (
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
                    <span className="badge">Status: {task.status}</span>
                    <span className="badge">Priority: {task.priority}</span>
                    {task.assignee && <span className="badge">Assignee: {task.assignee}</span>}
                  </div>
                  <div className="actions">
                    <button type="button" onClick={() => setEditingId(task.id)}>
                      Edit
                    </button>
                    <button type="button" className="danger" onClick={() => void handleDelete(task.id)}>
                      Delete
                    </button>
                  </div>
                </>
              )}
            </article>
          ))}
        </section>
      )}
    </main>
  );
}
