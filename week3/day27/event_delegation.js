// ==========================================
// Day 27: Event Delegation & Dynamic DOM Management
// Student: Aryan Khadke
// ==========================================

console.log("=== Event Delegation Demonstration ===");

// Instead of attaching event listeners to each individual button inside a dynamic list,
// we attach a single listener to the parent wrapper (`event.target.matches`).

function setupEventDelegation(parentContainerId) {
    const parent = document.getElementById(parentContainerId);
    if (!parent) return;

    parent.addEventListener("click", function(event) {
        // Check if the clicked element inside parent is a delete or action button
        if (event.target.matches(".action-btn")) {
            const itemTitle = event.target.getAttribute("data-title");
            console.log(`Action triggered on delegated element: ${itemTitle}`);
            alert(`✔ Event Delegation works! Action clicked for: ${itemTitle}`);
        }
        
        if (event.target.matches(".delete-btn")) {
            const cardElem = event.target.closest(".delegated-card");
            if (cardElem) {
                cardElem.remove();
                console.log("✔ Element removed dynamically using closest() delegation.");
            }
        }
    });
}
