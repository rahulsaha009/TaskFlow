const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const clearCompleted = document.getElementById("clearCompleted");
const dateElement = document.getElementById("date");


/* Display current date */

const today = new Date();

dateElement.textContent = today.toLocaleDateString(
    "en-US",
    {
        weekday: "long",
        day: "numeric",
        month: "long"
    }
);


/* Load tasks from localStorage */

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


/* Save tasks */

function saveTasks() {

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}


/* Add task */

function addTask() {

    const taskText = taskInput.value.trim();

    if (taskText === "") {

        taskInput.focus();
        return;

    }

    const newTask = {

        id: Date.now(),

        text: taskText,

        completed: false

    };


    tasks.push(newTask);

    saveTasks();

    renderTasks();

    taskInput.value = "";

    taskInput.focus();

}


/* Render tasks */

function renderTasks() {

    taskList.innerHTML = "";


    tasks.forEach(function(task) {

        const li = document.createElement("li");

        li.className = "task";

        if (task.completed) {

            li.classList.add("completed");

        }


        li.innerHTML = `

            <div class="checkbox ${task.completed ? "checked" : ""}">
                ${task.completed
                    ? '<i class="fa-solid fa-check"></i>'
                    : ""
                }
            </div>

            <span class="task-text">
                ${task.text}
            </span>

            <button class="delete-btn">
                <i class="fa-solid fa-trash"></i>
            </button>

        `;


        /* Complete task */

        const checkbox = li.querySelector(".checkbox");

        checkbox.addEventListener("click", function() {

            task.completed = !task.completed;

            saveTasks();

            renderTasks();

        });


        /* Delete task */

        const deleteButton = li.querySelector(".delete-btn");

        deleteButton.addEventListener("click", function() {

            tasks = tasks.filter(function(item) {

                return item.id !== task.id;

            });

            saveTasks();

            renderTasks();

        });


        taskList.appendChild(li);

    });


    updateTaskCount();

}


/* Update remaining tasks */

function updateTaskCount() {

    const remainingTasks = tasks.filter(function(task) {

        return !task.completed;

    }).length;


    taskCount.textContent =
        `${remainingTasks} ${
            remainingTasks === 1 ? "task" : "tasks"
        } remaining`;

}


/* Clear completed tasks */

clearCompleted.addEventListener("click", function() {

    tasks = tasks.filter(function(task) {

        return !task.completed;

    });

    saveTasks();

    renderTasks();

});


/* Add task button */

addButton.addEventListener("click", addTask);


/* Press Enter */

taskInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        addTask();

    }

});


/* Initial render */

renderTasks();