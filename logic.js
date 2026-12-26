
// Get HTML elements

let taskInput = document.getElementById("taskInput");

let taskList = document.getElementById("taskList");


// Load saved tasks

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


// Display tasks

function displayTasks() {

    taskList.innerHTML = "";

    tasks.forEach(function(task, index) {

        let li = document.createElement("li");

        let span = document.createElement("span");

        span.innerText = task.text;

        if (task.completed) {
            span.classList.add("completed");
        }

        // Mark task as completed

        span.onclick = function() {

            tasks[index].completed = !tasks[index].completed;

            saveTasks();

        };


        // Delete button

        let deleteBtn = document.createElement("button");

        deleteBtn.innerText = "Delete";

        deleteBtn.classList.add("delete");

        deleteBtn.onclick = function() {

            tasks.splice(index, 1);

            saveTasks();

        };


        li.appendChild(span);

        li.appendChild(deleteBtn);

        taskList.appendChild(li);

    });

}


// Add new task

function addTask() {

    let task = taskInput.value.trim();

    if (task === "") {

        alert("Please enter a task!");

        return;

    }

    tasks.push({
        text: task,
        completed: false
    });

    taskInput.value = "";

    saveTasks();

}


// Save tasks in local storage

function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTasks();

}


// Display saved tasks when page opens

displayTasks();


