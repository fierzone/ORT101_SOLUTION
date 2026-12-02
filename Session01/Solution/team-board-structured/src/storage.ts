import { Task, TaskStatus } from './types';

const STORAGE_KEY = 'team-board-tasks-v1';
const VALID_STATUSES: TaskStatus[] = ['todo', 'doing', 'done'];

const DEFAULT_TASKS: Task[] = [
  {
    id: 'seed-1',
    title: 'Write PRD draft',
    assignee: 'Lan',
    status: 'todo',
    createdAt: new Date().toISOString().slice(0, 10),
  },
];

function isValidTask(item: unknown): item is Task {
  if (!item || typeof item !== 'object') return false;
  const candidate = item as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.title === 'string' &&
    candidate.title.trim().length > 0 &&
    typeof candidate.createdAt === 'string' &&
    VALID_STATUSES.includes(candidate.status as TaskStatus) &&
    (candidate.assignee === undefined || typeof candidate.assignee === 'string')
  );
}

export function loadTasks(): Task[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_TASKS;
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return DEFAULT_TASKS;
    return parsed.filter(isValidTask);
  } catch {
    return DEFAULT_TASKS;
  }
}

export function saveTasks(tasks: Task[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}
