// In-memory state (lost on reload - typical vague prompt omission)
let tasks = [
  { id: 1, title: "Setup project", status: "todo" },
  { id: 2, title: "Design homepage", status: "in-progress" }
];

const form = document.getElementById("task-form");
const input = document.getElementById("task-input");

function render() {
  ["todo", "in-progress", "done"].forEach((status) => {
    const container = document.getElementById(`${status}-list`);
    container.innerHTML = "";
    tasks
      .filter((t) => t.status === status)
      .forEach((task) => {
        const card = document.createElement("div");
        card.className = "task-card";
        card.innerHTML = `
          <div>${task.title}</div>
          <div class="task-actions">
            ${status !== "todo" ? `<button onclick="moveTask(${task.id}, 'todo')">To Do</button>` : ""}
            ${status !== "in-progress" ? `<button onclick="moveTask(${task.id}, 'in-progress')">In Progress</button>` : ""}
            ${status !== "done" ? `<button onclick="moveTask(${task.id}, 'done')">Done</button>` : ""}
            <button onclick="deleteTask(${task.id})">Delete</button>
          </div>
        `;
        container.appendChild(card);
      });
  });
}

window.moveTask = function (id, newStatus) {
  tasks = tasks.map((t) => (t.id === id ? { ...t, status: newStatus } : t));
  render();
};

window.deleteTask = function (id) {
  tasks = tasks.filter((t) => t.id !== id);
  render();
};

form.addEventListener("submit", (e) => {
  e.preventDefault();
  tasks.push({ id: Date.now(), title: input.value, status: "todo" });
  input.value = "";
  render();
});

render();
