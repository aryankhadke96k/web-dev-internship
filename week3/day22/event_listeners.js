// ==========================================
// Day 22: JavaScript Event Listeners Practice
// Student: Aryan Khadke
// ==========================================

// 1. Adding Click Event Listener
function attachClickEvent(buttonId, outputId) {
    const btn = document.getElementById(buttonId);
    const output = document.getElementById(outputId);
    
    if (btn && output) {
        btn.addEventListener("click", function() {
            output.innerText = "Button clicked via addEventListener!";
            console.log("Click event triggered successfully.");
        });
    }
}

// 2. Real-time Input Event Listener
function attachInputEvent(inputId, displayId) {
    const inputField = document.getElementById(inputId);
    const displayArea = document.getElementById(displayId);
    
    if (inputField && displayArea) {
        inputField.addEventListener("input", function(e) {
            displayArea.innerText = e.target.value;
        });
    }
}
