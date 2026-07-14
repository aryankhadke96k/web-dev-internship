// ==========================================
// Day 27: Master Regex & Event Delegation Script
// Student: Aryan Khadke
// Topics: Regular Expressions, Form Validation, Event Delegation
// ==========================================

console.log("=== DAY 27 MASTER SCRIPT INITIALIZED ===");

function validateRegistrationForm(event) {
    event.preventDefault();

    const username = document.getElementById("regUser").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const phone = document.getElementById("regPhone").value.trim();
    const feedbackElem = document.getElementById("formFeedback");

    const userRegex = /^[a-zA-Z0-9_]{4,15}$/;
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const phoneRegex = /^[6-9]\d{9}$/;

    if (!userRegex.test(username)) {
        feedbackElem.className = "p-3 rounded bg-dark border border-danger text-danger small mb-3";
        feedbackElem.innerHTML = "✖ Invalid Username! Must be 4-15 characters (letters, numbers, underscore).";
        return false;
    }

    if (!emailRegex.test(email)) {
        feedbackElem.className = "p-3 rounded bg-dark border border-danger text-danger small mb-3";
        feedbackElem.innerHTML = "✖ Invalid Email Format! Please enter a valid address (e.g. aryan@msbte.edu.in).";
        return false;
    }

    if (!phoneRegex.test(phone)) {
        feedbackElem.className = "p-3 rounded bg-dark border border-danger text-danger small mb-3";
        feedbackElem.innerHTML = "✖ Invalid Mobile Number! Must be 10 digits starting with 6, 7, 8, or 9.";
        return false;
    }

    feedbackElem.className = "p-3 rounded bg-dark border border-success text-success small mb-3";
    feedbackElem.innerHTML = `✔ Form Validation Successful! Welcome, <strong>${username}</strong> (${email}). Data passed exact Regex verification!`;
    return true;
}
