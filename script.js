const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const filterBtns = document.querySelectorAll(".filter-btn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

/* Save to Local Storage */
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

/* Render Tasks */
function renderTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {

        if(currentFilter === "active")
            return !task.completed;

        if(currentFilter === "completed")
            return task.completed;

        return true;
    });

    filteredTasks.forEach(task => {

        const li = document.createElement("li");

        li.className = task.completed
            ? "task completed"
            : "task";

        li.dataset.id = task.id;

        li.innerHTML = `
            <span>${task.text}</span>

            <div class="actions">
                <button class="complete">
                    ${task.completed ? "Undo" : "Done"}
                </button>

                <button class="edit">Edit</button>

                <button class="delete">Delete</button>
            </div>
        `;

        taskList.appendChild(li);
    });
}

/* Add Task */
function addTask() {

    const text = taskInput.value.trim();

    if(text === "") return;

    const task = {
        id: Date.now(),
        text,
        completed: false
    };

    tasks.push(task);

    saveTasks();
    renderTasks();

    taskInput.value = "";
}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", (e) => {
    if(e.key === "Enter"){
        addTask();
    }
});

/* Event Delegation */
taskList.addEventListener("click", (e) => {

    const taskElement = e.target.closest(".task");

    if(!taskElement) return;

    const id = Number(taskElement.dataset.id);

    const task = tasks.find(t => t.id === id);

    /* Delete */
    if(e.target.classList.contains("delete")){

        tasks = tasks.filter(t => t.id !== id);
    }

    /* Complete */
    if(e.target.classList.contains("complete")){

        task.completed = !task.completed;
    }

    /* Edit */
    if(e.target.classList.contains("edit")){

        const newText = prompt("Edit task:", task.text);

        if(newText && newText.trim() !== ""){
            task.text = newText.trim();
        }
    }

    saveTasks();
    renderTasks();
});

/* Filters */
filterBtns.forEach(btn => {

    btn.addEventListener("click", () => {

        filterBtns.forEach(b =>
            b.classList.remove("active")
        );

        btn.classList.add("active");

        currentFilter = btn.dataset.filter;

        renderTasks();
    });
});

/* Initial Load */
renderTasks();