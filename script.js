const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Load saved tasks from localStorage
document.addEventListener("DOMContentLoaded", loadTasks);

// Add task
addBtn.addEventListener("click", () => {
  const task = taskInput.value.trim();
  if (task !== "") {
    addTask(task);
    saveTask(task);
    taskInput.value = "";
  }
});

// Add task to UI
function addTask(task, completed = false) {
  const li = document.createElement("li");
  li.textContent = task;

  if (completed) {
    li.classList.add("completed");
  }

  // Toggle complete on click
  li.addEventListener("click", () => {
    li.classList.toggle("completed");
    updateLocalStorage();
  });

  // Delete button
  const delBtn = document.createElement("button");
  delBtn.textContent = "X";
  delBtn.classList.add("delete-btn");
  delBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    li.remove();
    updateLocalStorage();
  });

  li.appendChild(delBtn);
  taskList.appendChild(li);
}

// Save task to localStorage
function saveTask(task) {
  const tasks = getTasks();
  tasks.push({ name: task, completed: false });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks from localStorage
function loadTasks() {
  const tasks = getTasks();
  tasks.forEach(t => addTask(t.name, t.completed));
}

// Update localStorage after changes
function updateLocalStorage() {
  const tasks = [];
  document.querySelectorAll("li").forEach(li => {
    tasks.push({
      name: li.childNodes[0].textContent,
      completed: li.classList.contains("completed")
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Get tasks from localStorage
function getTasks() {
  return JSON.parse(localStorage.getItem("tasks")) || [];
}
