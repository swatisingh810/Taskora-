/*const filter = document.querySelector(".filter");
const input = document.querySelector(".input");
const main = document.querySelector("#main2");
const add = document.querySelector(".add");

if(localStorage.getItem("box")) {
document.body.classList.add(localStorage.getItem("box"));
}

const abcd = document.createElement("div");
abcd.classList.add("abcd");

window.addEventListener("mousemove", function(dets) {
    abcd.style.top = dets.clientY + "px";
    abcd.style.left = dets.clientX + "px";
});

const taskbox = document.createElement("div");
taskbox.classList.add("taskbox");

const box = document.createElement("div");
box.classList.add("box");

const task = document.createElement("div");
task.classList.add("task");

add.addEventListener("click", function(){
    main.appendChild(taskbox);
    taskbox.appendChild(box);
    taskbox.appendChild(task);
});

box.addEventListener("click", function(){
    box.innerHTML = '<img src="tick.png">';
});

box.addEventListener("click", function(dets) {
    dets.target.classList.toggle(task);
    box.appendChild(task);
    localStorage.setItem("box", "task");
});*/

const taskInput = document.getElementById("taskInput");

const createButton = document.getElementById("createButton");

const addButton = document.getElementById("addButton");

const inputSection = document.getElementById("inputSection");

const taskList = document.getElementById("taskList");

const filterButton = document.getElementById("filterButton");

const filterMenu = document.getElementById("filterMenu");

const filterLabel = document.getElementById("filterLabel");

const emptyMessage = document.getElementById("emptyMessage");

const clearAllButton = document.getElementById("clearAll");

//Data

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";


function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));

}



createButton.addEventListener("click", function () {

    inputSection.classList.toggle("hidden");

});



function addTask() {

    const title = taskInput.value.trim();

    if (title === "") {

        alert("Please enter a task");

        return;

    }

    const newTask = {

        id: Date.now(),

        title: title,

        completed: false

    };

    tasks.push(newTask);

    saveTasks();

    taskInput.value = "";

    renderTasks();

    inputSection.classList.add("hidden");

}



function renderTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks;


    // Filter Pending Tasks

    if (currentFilter === "pending") {

        filteredTasks = tasks.filter(function (task) {

            return !task.completed;

        });

    }


    // Filter Completed Tasks

    else if (currentFilter === "completed") {

        filteredTasks = tasks.filter(function (task) {

            return task.completed;

        });

    }


    // Create Task Elements

    filteredTasks.forEach(function (task) {

        const taskItem = document.createElement("div");

        taskItem.classList.add("task-item");


        if (task.completed) {

            taskItem.classList.add("completed");

        }


        // Task Left Section

        const taskLeft = document.createElement("div");

        taskLeft.classList.add("task-left");


        // Checkbox

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.checked = task.completed;

        checkbox.classList.add("task-checkbox");


        checkbox.addEventListener("change", function () {

            toggleTask(task.id);

        });


        // Task Text

        const taskText = document.createElement("span");

        taskText.classList.add("task-text");

        taskText.textContent = task.title;


        taskLeft.appendChild(checkbox);

        taskLeft.appendChild(taskText);


        // Delete Button

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.classList.add("delete-btn");


        deleteButton.addEventListener("click", function () {

            deleteTask(task.id);

        });


        // Append Elements

        taskItem.appendChild(taskLeft);

        taskItem.appendChild(deleteButton);

        taskList.appendChild(taskItem);

    });


    // Empty Message

    emptyMessage.classList.toggle("hidden", filteredTasks.length > 0);


    if (filteredTasks.length === 0 && tasks.length > 0) {

        if (currentFilter === "pending") {

            emptyMessage.textContent = "No pending tasks!";

        }

        else if (currentFilter === "completed") {

            emptyMessage.textContent = "No completed tasks!";

        }

    }

    else {

        emptyMessage.textContent = "No tasks yet...";

    }


    updateStats();

}



function toggleTask(id) {

    tasks = tasks.map(function (task) {

        if (task.id === id) {

            return {

                ...task,

                completed: !task.completed

            };

        }

        return task;

    });

    saveTasks();

    renderTasks();

}




function deleteTask(id) {

    tasks = tasks.filter(function (task) {

        return task.id !== id;

    });

    saveTasks();

    renderTasks();

}




filterButton.addEventListener("click", function () {

    filterMenu.classList.toggle("hidden");

});


filterMenu.addEventListener("click", function (event) {

    const selectedFilter = event.target.dataset.filter;

    if (!selectedFilter) return;

    currentFilter = selectedFilter;


    if (currentFilter === "all") {

        filterLabel.textContent = "All Tasks";

    }

    else if (currentFilter === "pending") {

        filterLabel.textContent = "Pending";

    }

    else if (currentFilter === "completed") {

        filterLabel.textContent = "Completed";

    }


    filterMenu.classList.add("hidden");

    renderTasks();

});




function updateStats() {

    const total = tasks.length;

    const completed = tasks.filter(function (task) {

        return task.completed;

    }).length;

    const pending = total - completed;


    document.getElementById("totalTasks").textContent = total;

    document.getElementById("completedTasks").textContent = completed;

    document.getElementById("pendingTasks").textContent = pending;

}




clearAllButton.addEventListener("click", function () {

    if (tasks.length === 0) return;

    const confirmDelete = confirm("Are you sure you want to delete all tasks?");

    if (confirmDelete) {

        tasks = [];

        saveTasks();

        renderTasks();

    }

});




addButton.addEventListener("click", addTask);


taskInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

        addTask();

    }

});




renderTasks();