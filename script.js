const addBtn = document.getElementById("add-item");
const todayList = document.querySelector(".list-today");
const futureList = document.querySelector(".list-future");
const completedList = document.querySelector(".list-completed");

//  Use a consistent variable name everywhere
let todoList = JSON.parse(localStorage.getItem("todoList")) || [];

addBtn.addEventListener("click", () => {
  const taskName = document.getElementById("task").value.trim();
  const deadline = document.getElementById("deadline").value;
  const priority = document.getElementById("priority").value;

  if (!taskName || !deadline || !priority || priority === "Priority") {
    alert("Please fill all fields!");
    return;
  }

  const today = new Date().toISOString().split("T")[0];
  if (deadline < today) {
    alert("Please do not select a past date!");
    return;
  }

  const task = {
    id: Date.now(),
    name: taskName,
    date: deadline,
    priority: priority,
    completed: false,
  };

  todoList.push(task);
  localStorage.setItem("todoList", JSON.stringify(todoList));

  renderTasks();

  // Clear input fields after adding
  document.getElementById("task").value = "";
  document.getElementById("deadline").value = "";
  document.getElementById("priority").value = "Priority";
});

function renderTasks() {
  // Clear all lists before re-render
  todayList.innerHTML = "";
  futureList.innerHTML = "";
  completedList.innerHTML = "";

  const today = new Date().toISOString().split("T")[0];

  todoList.forEach((task) => {
    const li = document.createElement("li");
    li.style.display = "flex";
    li.style.justifyContent = "space-between";
    li.style.alignItems = "center";
    li.style.padding = "5px 10px";
    li.style.gap = "10px";
    li.style.borderBottom = "1px solid #ccc";

    li.innerHTML = `
      <span>${task.name}</span>
      <span>${task.date}</span>
      <span>${task.priority}</span>
      <div class="btn-list">
      ${!task.completed ? `<button class="complete-btn"><i class="fa fa-check complete-icon" title="Mark as completed"></i></button>` : ""}
      <button class="delete-btn"><i class="fa fa-trash-o"></i></button>
      </div>
    `;

    // DELETE FUNCTION
    li.querySelector(".delete-btn").addEventListener("click", () => {
      todoList = todoList.filter((t) => t.id !== task.id);
      localStorage.setItem("todoList", JSON.stringify(todoList));
      renderTasks();
    });

    //  COMPLETE FUNCTION
    const completeBtn = li.querySelector(".complete-btn");
    if (completeBtn) {
      completeBtn.addEventListener("click", () => {
        task.completed = true;
        localStorage.setItem("todoList", JSON.stringify(todoList));
        renderTasks();
      });
    }

    // APPEND TASK TO CORRECT LIST
    if (task.completed) {
      completedList.appendChild(li);
    } else if (task.date === today) {
      todayList.appendChild(li);
    } else if (task.date > today) {
      futureList.appendChild(li);
    }
  });
}

//  Render tasks on page reload
renderTasks();
