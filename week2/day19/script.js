// Day 19 JavaScript Practice Script
// Student: Aryan Khadke

let count = 0;

function welcomeMessage() {
    alert("Hello Aryan! JavaScript is loaded and working correctly.");
}

function incrementCounter() {
    count = count + 1;
    document.getElementById("counterValue").innerText = count;
}

function resetCounter() {
    count = 0;
    document.getElementById("counterValue").innerText = count;
}
