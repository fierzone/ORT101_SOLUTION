import { FormEvent, useEffect, useState } from 'react';
import { COLUMNS, MAX_TITLE_LENGTH, Task, TaskStatus } from './types';
import { loadTasks, saveTasks } from './storage';
import './App.css';

export function App() {
  const [tasks, setTasks] = useState<Task[]>(() => loadTasks());
  const [title, setTitle] = useState('');
  const [assignee, setAssignee] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedTitle = title.trim();
    const trimmedAssignee = assignee.trim();

    if (!trimmedTitle) {
      setError('Tiêu đề công việc là bắt buộc.');
      return;
    }

    if (trimmedTitle.length > MAX_TITLE_LENGTH) {
      setError(`Tiêu đề không được vượt quá ${MAX_TITLE_LENGTH} ký tự (hiện tại: ${trimmedTitle.length}).`);
      return;
    }

    const newTask: Task = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title: trimmedTitle,
      assignee: trimmedAssignee || undefined,
      status: 'todo',
      createdAt: new Date().toISOString().slice(0, 10),
    };

    setTasks((prev) => [newTask, ...prev]);
    setTitle('');
    setAssignee('');
    setError('');
  }

  function moveTask(id: string, status: TaskStatus) {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, status } : task))
    );
  }

  function deleteTask(id: string) {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }

  return (
    <div className="app">
      <header className="header">
        <div>
          <h1>Team Board</h1>
          <p className="subtitle">Theo dõi công việc nhóm (lưu tự động trên localStorage)</p>
        </div>
      </header>

      <form className="task-form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="task-title">
            Tiêu đề <span className="char-count">({title.trim().length}/{MAX_TITLE_LENGTH})</span>
          </label>
          <input
            id="task-title"
            type="text"
            placeholder="Ví dụ: Write PRD draft"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (error) setError('');
            }}
          />
        </div>

        <div className="field">
          <label htmlFor="task-assignee">Người phụ trách (tùy chọn)</label>
          <input
            id="task-assignee"
            type="text"
            placeholder="Ví dụ: Lan"
            value={assignee}
            onChange={(e) => setAssignee(e.target.value)}
          />
        </div>

        <button type="submit" className="btn-primary">
          Thêm công việc
        </button>
      </form>

      {error && (
        <p className="error-message" role="alert">
          {error}
        </p>
      )}

      <main className="board">
        {COLUMNS.map((column) => {
          const columnTasks = tasks.filter((task) => task.status === column.key);
          return (
            <section key={column.key} className="column">
              <div className="column-header">
                <h2>{column.label}</h2>
                <span className="badge">{columnTasks.length}</span>
              </div>

              <div className="task-list">
                {columnTasks.length === 0 ? (
                  <p className="empty">Chưa có công việc nào</p>
                ) : (
                  columnTasks.map((task) => (
                    <article key={task.id} className="task-card">
                      <h3 className="task-title">{task.title}</h3>
                      <div className="task-meta">
                        <span>{task.assignee ? `Phụ trách: ${task.assignee}` : 'Chưa phân công'}</span>
                        <span>Ngày tạo: {task.createdAt}</span>
                      </div>
                      <div className="task-actions">
                        {COLUMNS.filter((c) => c.key !== task.status).map((target) => (
                          <button
                            key={target.key}
                            type="button"
                            className="btn-secondary"
                            onClick={() => moveTask(task.id, target.key)}
                          >
                            → {target.label}
                          </button>
                        ))}
                        <button
                          type="button"
                          className="btn-danger"
                          onClick={() => deleteTask(task.id)}
                        >
                          Xóa
                        </button>
                      </div>
                    </article>
                  ))
                )}
              </div>
            </section>
          );
        })}
      </main>
    </div>
  );
}

export default App;
