const STORAGE_KEY = "agileBoardTasks";

let tasks = [];
let currentFilter = "all";
let editingId = null;

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const prioritySelect = document.getElementById("prioritySelect");
const formError = document.getElementById("formError");
const filters = document.getElementById("filters");
const taskCount = document.getElementById("taskCount");
const taskList = document.getElementById("taskList");
const emptyMessage = document.getElementById("emptyMessage");

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function loadTasks() {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      tasks = Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      tasks = [];
    }
  }
}

function addTask(text, priority) {
  const task = {
    id: Date.now(),
    text: text,
    completed: false,
    priority: priority
  };
  tasks.push(task);
  saveTasks();
  renderTasks();
}

function toggleTask(id) {
  const task = tasks.find(item => item.id === id);
  if (task) {
    task.completed = !task.completed;
    saveTasks();
    renderTasks();
  }
}

function deleteTask(id) {
  tasks = tasks.filter(item => item.id !== id);
  saveTasks();
  renderTasks();
}

function startEdit(id) {
  editingId = id;
  renderTasks();
}

function cancelEdit() {
  editingId = null;
  formError.textContent = "";
  renderTasks();
}

function saveEdit(id, newText) {
  const text = newText.trim();

  if (text === "") {
    formError.textContent = "Task text cannot be empty.";
    return;
  }

  const task = tasks.find(item => item.id === id);
  if (task) {
    task.text = text;
  }

  editingId = null;
  formError.textContent = "";
  saveTasks();
  renderTasks();
}

function getVisibleTasks() {
  if (currentFilter === "completed") {
    return tasks.filter(item => item.completed);
  }
  if (currentFilter === "pending") {
    return tasks.filter(item => !item.completed);
  }
  return tasks;
}

function makeButton(label, action, className) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.dataset.action = action;
  button.className = className;
  return button;
}

function createTaskItem(task) {
  const li = document.createElement("li");
  li.className = "task-item";
  li.dataset.id = task.id;

  if (task.completed) {
    li.classList.add("completed");
  }

  if (task.id === editingId) {
    const editInput = document.createElement("input");
    editInput.type = "text";
    editInput.value = task.text;
    editInput.className = "edit-input";
    editInput.setAttribute("aria-label", "Edit task");

    li.append(
      editInput,
      makeButton("Save", "save", "btn-save"),
      makeButton("Cancel", "cancel", "btn-cancel")
    );
    return li;
  }

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.completed;
  checkbox.dataset.action = "toggle";
  checkbox.setAttribute("aria-label", "Mark task as completed");

  const text = document.createElement("span");
  text.className = "task-text";
  text.textContent = task.text;

  const badge = document.createElement("span");
  badge.className = "badge badge-" + task.priority.toLowerCase();
  badge.textContent = task.priority;

  li.append(
    checkbox,
    text,
    badge,
    makeButton("Edit", "edit", "btn-edit"),
    makeButton("Delete", "delete", "btn-delete")
  );

  return li;
}

function updateCount() {
  const completedCount = tasks.filter(item => item.completed).length;
  const pendingCount = tasks.length - completedCount;

  taskCount.textContent =
    "Total: " + tasks.length +
    " | Completed: " + completedCount +
    " | Pending: " + pendingCount;
}

function renderTasks() {
  taskList.innerHTML = "";

  const visibleTasks = getVisibleTasks();

  for (let i = 0; i < visibleTasks.length; i++) {
    taskList.appendChild(createTaskItem(visibleTasks[i]));
  }

  emptyMessage.classList.toggle("hidden", visibleTasks.length > 0);
  updateCount();

  if (editingId !== null) {
    const editInput = taskList.querySelector(".edit-input");
    if (editInput) {
      editInput.focus();
    }
  }
}

taskList.addEventListener("click", function (event) {
  const target = event.target;
  const action = target.dataset.action;

  if (!action) {
    return;
  }

  const item = target.closest(".task-item");
  const id = Number(item.dataset.id);

  if (action === "toggle") {
    toggleTask(id);
  } else if (action === "delete") {
    deleteTask(id);
  } else if (action === "edit") {
    startEdit(id);
  } else if (action === "cancel") {
    cancelEdit();
  } else if (action === "save") {
    const newText = item.querySelector(".edit-input").value;
    saveEdit(id, newText);
  }
});

taskList.addEventListener("keydown", function (event) {
  if (!event.target.classList.contains("edit-input")) {
    return;
  }

  const item = event.target.closest(".task-item");
  const id = Number(item.dataset.id);

  if (event.key === "Enter") {
    saveEdit(id, event.target.value);
  } else if (event.key === "Escape") {
    cancelEdit();
  }
});

filters.addEventListener("click", function (event) {
  const filter = event.target.dataset.filter;

  if (!filter) {
    return;
  }

  currentFilter = filter;

  const buttons = filters.querySelectorAll(".filter-btn");
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].classList.toggle("active", buttons[i].dataset.filter === currentFilter);
  }

  renderTasks();
});

taskForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const text = taskInput.value.trim();

  if (text === "") {
    formError.textContent = "Please enter a task.";
    return;
  }

  formError.textContent = "";
  addTask(text, prioritySelect.value);
  taskForm.reset();
  taskInput.focus();
});

loadTasks();
renderTasks();