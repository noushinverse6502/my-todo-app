const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const clearAllButton = document.getElementById("clear-all");
const storageKey = "saved-tasks";

function saveTasks() {
  const tasks = Array.from(list.querySelectorAll(".task-text"))
    .map((task) => ({
      text: task.textContent,
      done: task.classList.contains("done")
    }));
  localStorage.setItem(storageKey, JSON.stringify(tasks));
}

function addTask(taskText, isDone) {
  const item = document.createElement("li");
  item.className = "todo-item";

  const taskDetails = document.createElement("div");
  taskDetails.className = "task-details";

  const doneLabel = document.createElement("label");
  doneLabel.className = "done-checkbox-label";

  const doneCheckbox = document.createElement("input");
  doneCheckbox.className = "done-checkbox";
  doneCheckbox.type = "checkbox";
  doneCheckbox.checked = isDone;
  doneCheckbox.setAttribute("aria-label", `Mark ${taskText} done`);
  doneLabel.append(doneCheckbox);

  const task = document.createElement("span");
  task.className = "task-text";
  task.textContent = taskText;
  task.classList.toggle("done", isDone);

  doneCheckbox.addEventListener("change", function () {
    task.classList.toggle("done", doneCheckbox.checked);
    saveTasks();
  });

  const deleteButton = document.createElement("button");
  deleteButton.className = "delete-button";
  deleteButton.type = "button";
  deleteButton.textContent = "Delete";
  deleteButton.setAttribute("aria-label", `Delete ${taskText}`);

  deleteButton.addEventListener("click", function () {
    item.remove();
    saveTasks();
  });

  taskDetails.append(doneLabel, task);
  item.append(taskDetails, deleteButton);
  list.append(item);
}

const savedTasks = JSON.parse(localStorage.getItem(storageKey) || "[]");

savedTasks.forEach(function (savedTask) {
  if (typeof savedTask === "string") {
    addTask(savedTask, false);
  } else {
    addTask(savedTask.text, Boolean(savedTask.done));
  }
});

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const taskText = input.value.trim();

  if (taskText === "") {
    return;
  }

  addTask(taskText, false);
  saveTasks();
  input.value = "";
  input.focus();
});

clearAllButton.addEventListener("click", function () {
  list.replaceChildren();
  saveTasks();
});
