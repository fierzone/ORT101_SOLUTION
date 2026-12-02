# PRD – Team Board (v1)

> Product Requirements Document written for **humans and coding agents**. Keep it short, specific, and testable.
> Commit it as `docs/PRD.md` and update it whenever scope changes.

## 1. Goal
Team Board helps small student engineering teams (4–5 members) track weekly tasks in one shared place so everyone knows what is planned, in progress, and done without losing items in chat.

## 2. Users & roles
| Role | Description | What they can do |
|------|-------------|------------------|
| Guest | Not signed in (v1 local mode) | View board, create, edit, move, and delete tasks during local development |
| Member | Signed-in team member (US-05) | Full task CRUD, assign tasks, filter/search, edit/delete tasks |
| Admin | Team lead (optional) | Archive completed tasks and manage board settings |

## 3. User stories & acceptance criteria
MoSCoW priority: **M**ust / **S**hould / **C**ould / **W**on't (this course).

### US-01 (Must) – Manage Tasks (Full CRUD)
**As a** team member, **I want** to create, view, edit, and delete tasks on the board, **so that** the team always has an up-to-date list of work.

Acceptance criteria (Given / When / Then):
- **Given** I am on the Team Board page, **when** I submit the new task form with a valid title ("Set up Prisma schema"), **then** the server returns HTTP 201 and the task appears in the list and persists after page reload.
- **Given** I am creating or editing a task, **when** I submit with an empty or whitespace-only title, **then** the API returns HTTP 400 with `{ "error": "Title is required" }` and the UI shows `"Title is required"` without saving.
- **Given** an existing task is displayed, **when** I edit its title, description, priority, or status and save, **then** `PUT /api/tasks/:id` returns HTTP 200 and the updated values are shown immediately.
- **Given** an existing task is displayed, **when** I click Delete and confirm, **then** `DELETE /api/tasks/:id` returns HTTP 204 and the task disappears from the list and database.

### US-02 (Must) – Move Task Status & Filter by Status/Priority
**As a** team member, **I want** to move tasks between `todo`, `in_progress`, and `done` columns and filter by status or priority, **so that** I can focus on high-priority work in progress.

Acceptance criteria (Given / When / Then):
- **Given** a task is in `todo`, **when** I change its status to `in_progress` (or click Move), **then** `PATCH /api/tasks/:id/status` (or `PUT /api/tasks/:id`) returns HTTP 200 and the task appears under the `in_progress` column.
- **Given** tasks exist with `low`, `medium`, and `high` priorities, **when** I select the `high` priority filter, **then** `GET /api/tasks?priority=high` returns only `high` priority tasks and the board renders only those tasks.
- **Given** an invalid status or priority query parameter is sent, **when** requesting `GET /api/tasks?priority=urgent`, **then** the API returns HTTP 400 with `{ "error": "..." }`.

### US-03 (Must) – Search Tasks & Assign Owners
**As a** team member, **I want** to search tasks by keyword and assign an owner to each task, **so that** I can quickly find my own work and see who is responsible.

Acceptance criteria (Given / When / Then):
- **Given** tasks exist on the board, **when** I request `GET /api/tasks?q=auth`, **then** the API returns only tasks whose title or description matches `"auth"` (case-insensitive).
- **Given** tasks are assigned to different teammates, **when** I request `GET /api/tasks?assignee=Alex`, **then** the API returns only tasks assigned to `"Alex"`.
- **Given** I create or update a task with an `assignee` string longer than 60 characters, **when** I submit, **then** the API returns HTTP 400 with `{ "error": "Assignee must be 60 characters or fewer" }`.

### US-04 (Must) – Board Summary Counters
**As a** team lead, **I want** to see live counts of tasks per status (`todo`, `in_progress`, `done`) and total count, **so that** I can check sprint progress at a glance.

Acceptance criteria (Given / When / Then):
- **Given** there are 2 `todo`, 1 `in_progress`, and 3 `done` tasks, **when** I view the board header, **then** it displays `Total: 6`, `To Do: 2`, `In Progress: 1`, `Done: 3`.
- **Given** I move 1 task from `todo` to `done`, **when** the update succeeds, **then** the counters immediately update to `To Do: 1` and `Done: 4`.

### US-05 (Must) – Team Member Authentication (Planned for Session 6–7)
**As a** team member, **I want** to register and sign in with email and password, **so that** only authenticated members can modify team tasks.

Acceptance criteria (Given / When / Then):
- **Given** a valid email and password (8+ chars), **when** I submit registration, **then** my password is stored hashed and I receive an auth token.
- **Given** an unauthenticated request to `POST /api/tasks` once auth is enabled, **when** sent without a valid token, **then** the API returns HTTP 401 with `{ "error": "Unauthorized" }`.

### Should / Could / Won't
- **US-06 (Should):** Due date field with overdue visual indicator.
- **US-07 (Could):** Export board tasks as JSON/CSV.
- **US-08 (Won't):** Real-time WebSocket multi-cursor editing, email notifications, or Jira sync.

## 4. Data model (first version)
| Entity | Key fields | Relations |
|--------|-----------|-----------|
| Task | `id` (Int PK), `title` (String), `description` (String?), `status` (`todo` \| `in_progress` \| `done`), `priority` (`low` \| `medium` \| `high`), `assignee` (String?), `createdAt`, `updatedAt` | (User relation added in US-05) |
| User (US-05) | `id`, `email` (unique), `passwordHash`, `name`, `createdAt` | 1–n Task |

## 5. Main screens / flow
1. **Board Page (`/`)**: Header with task summary counters, search/filter bar, inline "New Task" form, and 3-column task list (`To Do`, `In Progress`, `Done`) with edit/delete/move actions.
2. **Edit Task Modal / Inline Editor**: Edit title, description, status, priority, and assignee with validation feedback.

## 6. Non-functional requirements
- `GET /api/tasks` responds in < 200 ms for 50 tasks on localhost.
- All API request bodies and query parameters are validated with `zod`; validation errors return HTTP 400 with `{ "error": "<message>" }`.
- Responsive layout works cleanly down to a 375 px mobile viewport.

## 7. Out of scope
- Real-time collaborative cursors or WebSockets.
- File attachments or image uploads.
- OAuth / third-party SSO providers.
- Email or Slack notifications.
- Multi-organization / multi-tenant workspaces.

## 8. Constraints
- Stack: React + Vite + TypeScript (`client/`), Node.js + Express + TypeScript (`server/`), Prisma ORM + SQLite locally (`server/prisma/schema.prisma`), `zod`, npm workspaces.
- Timeline: 7 weeks of part-time team work.
- Zero paid APIs or external services required for local development.

## 9. Open questions
- Should completed tasks be archived automatically after 14 days, or manually by the team lead? (Deferred to Session 6).
