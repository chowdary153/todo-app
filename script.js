function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value;

    if (task === "") {
        alert("Enter a task!");
        return;
    }

    createTaskElement(task);
    input.value = "";
    saveTasks();
}

function createTaskElement(taskText) {
    let li = document.createElement("li");

    let span = document.createElement("span");
    span.innerText = taskText;

    // ✅ Done button
    let doneBtn = document.createElement("button");
    doneBtn.innerText = "Done";

    doneBtn.onclick = function () {
        li.classList.toggle("done");
        saveTasks();
    };

    // ❌ Delete button
    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";

    deleteBtn.onclick = function () {
        li.remove();
        saveTasks();
    };

    li.appendChild(span);
    li.appendChild(doneBtn);
    li.appendChild(deleteBtn);

    document.getElementById("taskList").appendChild(li);
}

// 💾 Save tasks
function saveTasks() {
    localStorage.setItem("tasks", document.getElementById("taskList").innerHTML);
}

// 🔄 Load tasks
function loadTasks() {
    let saved = localStorage.getItem("tasks");
    if (saved) {
        document.getElementById("taskList").innerHTML = saved;
    }
}

window.onload = loadTasks;function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if (task === "") {
        alert("Enter a task!");
        return;
    }

    let time = new Date().toLocaleString();

    createTaskElement(task, time);
    input.value = "";

    saveTasks();
    checkEmpty();
}

function createTaskElement(taskText, timeText, isDone = false) {
    let li = document.createElement("li");

    if (isDone) {
        li.classList.add("done");
    }

    let span = document.createElement("div");
    span.innerText = taskText;

    let time = document.createElement("div");
    time.innerText = timeText;
    time.classList.add("time");

    // Done button
    let doneBtn = document.createElement("button");
    doneBtn.innerText = "Done";

    doneBtn.onclick = function () {
        li.classList.toggle("done");
        saveTasks();
    };

    // Delete button
    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";

    deleteBtn.onclick = function () {
        li.remove();
        saveTasks();
        checkEmpty();
    };

    li.appendChild(span);
    li.appendChild(time);
    li.appendChild(doneBtn);
    li.appendChild(deleteBtn);

    document.getElementById("taskList").appendChild(li);
}

// Save tasks
function saveTasks() {
    let tasks = [];

    document.querySelectorAll("#taskList li").forEach(li => {
        tasks.push({
            text: li.children[0].innerText,
            time: li.children[1].innerText,
            done: li.classList.contains("done")
        });
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks
function loadTasks() {
    let saved = JSON.parse(localStorage.getItem("tasks"));

    if (saved) {
        saved.forEach(task => {
            createTaskElement(task.text, task.time, task.done);
        });
    }

    checkEmpty();
}

// Empty message
function checkEmpty() {
    let list = document.getElementById("taskList");
    let msg = document.getElementById("emptyMsg");

    msg.style.display = list.children.length === 0 ? "block" : "none";
}

// Enter key support
document.getElementById("taskInput").addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
});

window.onload = loadTasks;