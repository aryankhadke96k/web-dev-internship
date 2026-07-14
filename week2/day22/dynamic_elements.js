// ==========================================
// Day 22: JavaScript Dynamic DOM Elements
// Student: Aryan Khadke
// ==========================================

// Function to dynamically create a list item and append to parent UL
function addNewTaskItem(listContainerId, taskText) {
    const ul = document.getElementById(listContainerId);
    if (!ul || !taskText) return;

    // 1. Create new element
    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center bg-dark text-light border-secondary mb-2 rounded";
    li.innerText = taskText;

    // 2. Create Delete Button
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "btn btn-sm btn-outline-danger";
    deleteBtn.innerText = "Remove";

    deleteBtn.addEventListener("click", function() {
        ul.removeChild(li);
    });

    // 3. Append child elements
    li.appendChild(deleteBtn);
    ul.appendChild(li);
}
