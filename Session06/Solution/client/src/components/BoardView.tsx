import React, { useEffect, useState } from 'react';
import '../styles/tokens.css';

export type TaskStatus = 'todo' | 'doing' | 'done';

export interface Task {
  id: string;
  title: string;
  assignee?: string;
  status: TaskStatus;
  createdAt: string;
}

const COLUMNS: { key: TaskStatus; label: string }[] = [
  { key: 'todo', label: 'To do' },
  { key: 'doing', label: 'Doing' },
  { key: 'done', label: 'Done' },
];

export const BoardView: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState('');
  const [assignee, setAssignee] = useState('');
  const [activeMobileTab, setActiveMobileTab] = useState<TaskStatus>('todo');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/tasks')
      .then((res) => {
        if (!res.ok) throw new Error('Không thể tải danh sách công việc');
        return res.json();
      })
      .then((data: Task[]) => setTasks(data))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    setError(null);

    const res = await fetch('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: trimmed,
        assignee: assignee.trim() || undefined,
      }),
    });

    if (!res.ok) {
      setError('Không thể tạo công việc mới. Vui lòng thử lại.');
      return;
    }

    const created: Task = await res.json();
    setTasks((prev) => [created, ...prev]);
    setTitle('');
    setAssignee('');
  }

  async function handleMove(task: Task, nextStatus: TaskStatus) {
    const res = await fetch(`/api/tasks/${task.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: nextStatus }),
    });
    if (!res.ok) {
      setError('Không thể cập nhật trạng thái công việc.');
      return;
    }
    const updated: Task = await res.json();
    setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
  }

  return (
    <main
      style={{
        fontFamily: 'var(--font-family-base)',
        backgroundColor: 'var(--color-bg)',
        color: 'var(--color-text-primary)',
        minHeight: '100vh',
        padding: 'var(--space-4)',
      }}
    >
      <header style={{ marginBottom: 'var(--space-6)' }}>
        <h1 style={{ fontSize: 'var(--font-size-h1)', margin: 0 }}>Team Board</h1>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-body)' }}>
          Quản lý tiến độ công việc nhóm theo thời gian thực
        </p>
      </header>

      <form
        onSubmit={handleCreate}
        aria-label="Tạo công việc mới"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 'var(--space-2)',
          marginBottom: 'var(--space-6)',
        }}
      >
        <div>
          <label htmlFor="task-title" style={{ display: 'block', fontSize: 'var(--font-size-sm)' }}>
            Tên công việc
          </label>
          <input
            id="task-title"
            type="text"
            maxLength={80}
            required
            placeholder="Ví dụ: Thiết kế API đăng nhập"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{
              padding: 'var(--space-2) var(--space-3)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-sm)',
            }}
          />
        </div>

        <div>
          <label htmlFor="task-assignee" style={{ display: 'block', fontSize: 'var(--font-size-sm)' }}>
            Người phụ trách
          </label>
          <input
            id="task-assignee"
            type="text"
            placeholder="Ví dụ: Minh"
            value={assignee}
            onChange={(e) => setAssignee(e.target.value)}
            style={{
              padding: 'var(--space-2) var(--space-3)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-sm)',
            }}
          />
        </div>

        <button
          type="submit"
          style={{
            alignSelf: 'flex-end',
            backgroundColor: 'var(--color-primary)',
            color: '#ffffff',
            border: 'none',
            borderRadius: 'var(--radius-sm)',
            padding: 'var(--space-2) var(--space-4)',
            cursor: 'pointer',
          }}
        >
          Thêm công việc
        </button>
      </form>

      {error && (
        <div role="alert" style={{ color: 'var(--color-danger)', marginBottom: 'var(--space-4)' }}>
          {error}
        </div>
      )}

      {/* Mobile column tabs (375px viewport) */}
      <nav aria-label="Chọn cột trạng thái" style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>
        {COLUMNS.map((col) => (
          <button
            key={col.key}
            type="button"
            aria-pressed={activeMobileTab === col.key}
            onClick={() => setActiveMobileTab(col.key)}
            style={{
              padding: 'var(--space-2) var(--space-3)',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--color-border)',
              backgroundColor: activeMobileTab === col.key ? 'var(--color-accent-soft)' : 'var(--color-surface)',
              cursor: 'pointer',
            }}
          >
            {col.label} ({tasks.filter((t) => t.status === col.key).length})
          </button>
        ))}
      </nav>

      {loading ? (
        <p aria-live="polite">Đang tải bảng công việc...</p>
      ) : (
        <section
          aria-label="Bảng công việc"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 'var(--space-4)',
          }}
        >
          {COLUMNS.map((col) => {
            const colTasks = tasks.filter((t) => t.status === col.key);
            return (
              <div
                key={col.key}
                data-testid={`column-${col.key}`}
                style={{
                  backgroundColor: 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-md)',
                  padding: 'var(--space-4)',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                <h2 style={{ fontSize: 'var(--font-size-h2)', marginTop: 0 }}>
                  {col.label} ({colTasks.length})
                </h2>

                {colTasks.length === 0 ? (
                  <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--font-size-sm)' }}>
                    Chưa có công việc nào.
                  </p>
                ) : (
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 'var(--space-3)' }}>
                    {colTasks.map((task) => (
                      <li
                        key={task.id}
                        data-testid={`task-card-${task.id}`}
                        style={{
                          border: '1px solid var(--color-border)',
                          borderRadius: 'var(--radius-sm)',
                          padding: 'var(--space-3)',
                        }}
                      >
                        <div style={{ fontWeight: 600 }}>{task.title}</div>
                        {task.assignee && (
                          <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
                            Phụ trách: {task.assignee}
                          </div>
                        )}
                        <div style={{ display: 'flex', gap: 'var(--space-2)', marginTop: 'var(--space-2)' }}>
                          {COLUMNS.filter((c) => c.key !== task.status).map((target) => (
                            <button
                              key={target.key}
                              type="button"
                              onClick={() => handleMove(task, target.key)}
                              style={{
                                fontSize: 'var(--font-size-sm)',
                                padding: 'var(--space-1) var(--space-2)',
                                border: '1px solid var(--color-border)',
                                borderRadius: 'var(--radius-sm)',
                                backgroundColor: 'var(--color-bg)',
                                cursor: 'pointer',
                              }}
                            >
                              Chuyển sang {target.label}
                            </button>
                          ))}
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </section>
      )}
    </main>
  );
};
