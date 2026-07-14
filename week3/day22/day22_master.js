// ==========================================
// Day 22: Master DOM Manipulation Script
// Student: Aryan Khadke
// Topics: Selectors, Event Listeners, Dynamic Creation
// ==========================================

console.log("Day 22 JavaScript DOM Master script loaded.");

// Initialize interactive DOM manager
document.addEventListener("DOMContentLoaded", function() {
    const taskInput = document.getElementById("taskInput");
    const addTaskBtn = document.getElementById("addTaskBtn");
    const taskList = document.getElementById("taskList");

    if (addTaskBtn && taskInput && taskList) {
        addTaskBtn.addEventListener("click", function() {
            const text = taskInput.value.trim();
            if (text !== "") {
                const li = document.createElement("li");
                li.className = "list-group-item d-flex justify-content-between align-items-center bg-dark text-light border-secondary mb-2 rounded";
                li.innerText = text;

                const delBtn = document.createElement("button");
                delBtn.className = "btn btn-sm btn-outline-danger";
                delBtn.innerText = "Delete";
                delBtn.addEventListener("click", () => li.remove());

                li.appendChild(delBtn);
                taskList.appendChild(li);
                taskInput.value = "";
            }
        });
    }
});
