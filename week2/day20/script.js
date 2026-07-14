// Day 20 JavaScript Functions & Conditionals Script
// Student: Aryan Khadke

function checkPasswordStrength() {
    let pass = document.getElementById("passInput").value;
    let feedback = document.getElementById("passFeedback");

    if (pass.length === 0) {
        feedback.innerHTML = "<span class='text-secondary'>Start typing to check strength...</span>";
    } else if (pass.length < 5) {
        feedback.innerHTML = "<span class='text-danger'>Weak Password (Too short, < 5 chars)</span>";
    } else if (pass.length < 9) {
        feedback.innerHTML = "<span class='text-warning'>Moderate Password (Good, 5-8 chars)</span>";
    } else {
        feedback.innerHTML = "<span class='text-success'>Strong Password (Excellent, 9+ chars)</span>";
    }
}
