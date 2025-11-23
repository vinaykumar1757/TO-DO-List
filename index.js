let editIndex = -1;

function showCreateForm() {
    hideAll();
    document.getElementById("createForm").classList.remove("hidden");
}

function showActivity() {
    hideAll();
    document.getElementById("activityBox").classList.remove("hidden");
    loadActivity();
}

function hideAll() {
    document.getElementById("mainMenu").classList.add("hidden");
    document.getElementById("createForm").classList.add("hidden");
    document.getElementById("activityBox").classList.add("hidden");
}

function goHome() {
    hideAll();
    document.getElementById("mainMenu").classList.remove("hidden");
}

function saveTask() {
    const name = document.getElementById("taskName").value.trim();
    const desc = document.getElementById("taskDesc").value.trim();
    const date = document.getElementById("taskDate").value;
    const progress = document.getElementById("taskProgress").value;
    const priority = document.getElementById("taskPriority").value;
    const category = document.getElementById("taskCategory").value.trim();

    if (!name || !desc || !date || !category) {
        alert("Please fill all fields!");
        return;
    }

    const task = {
        name,
        desc,
        date,
        progress: progress || 0,
        priority: priority || "Low",
        category: category || "General"
    };

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    if (editIndex === -1) tasks.push(task);
    else {
        tasks[editIndex] = task;
        editIndex = -1;
    }

    localStorage.setItem("tasks", JSON.stringify(tasks));
    alert("Task Saved!");
    goHome();
}

function loadActivity() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    const list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((t, i) => {
        // fallback for old tasks
        t.priority = t.priority || "Low";
        t.category = t.category || "General";

        const li = document.createElement("li");
        li.className = "taskItem";

        li.innerHTML = `
            <div class="taskHeader">
                <span>${t.name}</span>
                <span class="priority-${t.priority}">${t.priority}</span>
            </div>

            <p>${t.desc}</p>

            <small>📅 ${t.date || "-"}</small><br>
            <small>🏷 Category: ${t.category}</small>

            <div class="progressBar">
                <div class="progressFill" style="width:${t.progress}%;"></div>
            </div>

            <button onclick="editTask(${i})" class="menuBtn">Edit</button>
            <button onclick="deleteTask(${i})" class="backBtn">Delete</button>
        `;
        list.appendChild(li);
    });
}

function editTask(i) {
    const t = JSON.parse(localStorage.getItem("tasks"))[i];

    editIndex = i;

    showCreateForm();
    document.getElementById("taskName").value = t.name;
    document.getElementById("taskDesc").value = t.desc;
    document.getElementById("taskDate").value = t.date;
    document.getElementById("taskProgress").value = t.progress;
    document.getElementById("taskPriority").value = t.priority || "Low";
    document.getElementById("taskCategory").value = t.category || "General";
}

function deleteTask(i) {
    let tasks = JSON.parse(localStorage.getItem("tasks"));
    tasks.splice(i, 1);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    loadActivity();
}

// DARK MODE TOGGLE
document.getElementById("darkToggle").onclick = () => {
    document.body.classList.toggle("dark");
};
