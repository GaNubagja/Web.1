const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const clearAll = document.getElementById("clearAll");

let tasks = [];

addBtn.addEventListener("click", addTask);
clearAll.addEventListener("click", () => {
  tasks = [];
  renderTasks();
});

function addTask() {
  const taskText = taskInput.value.trim();
  const taskDate = dateInput.value;

  if (taskText === "" || taskDate === "") {
    alert("Please enter task and date!");
    return;
  }

  const task = {
    id: Date.now(),
    text: taskText,
    date: taskDate,
    completed: false
  };

  tasks.push(task);
  taskInput.value = "";
  dateInput.value = "";
  renderTasks();
}

function renderTasks() {
  taskList.innerHTML = "";

  if (tasks.length === 0) {
    taskList.innerHTML = `<tr><td colspan="4" style="text-align:center;">No task found!</td></tr>`;
    return;
  }

  tasks.forEach(task => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${task.text}</td>
      <td>${task.date}</td>
      <td>${task.completed ? "Done" : "Pending"}</td>
      <td>
        <button class="action-btn complete-btn" onclick="toggleComplete(${task.id})">✔</button>
        <button class="action-btn delete-btn" onclick="deleteTask(${task.id})">✖</button>
      </td>
    `;

    taskList.appendChild(row);
  });
}

function toggleComplete(id) {
  tasks = tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  renderTasks();
}