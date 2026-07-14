// ==========================================
// Day 24: JavaScript Promises & Async/Await
// Student: Aryan Khadke
// ==========================================

// 1. Creating and Consuming a Promise
const checkServerStatus = new Promise((resolve, reject) => {
    let isServerOnline = true;
    
    setTimeout(() => {
        if (isServerOnline) {
            resolve("✔ Server connected successfully!");
        } else {
            reject("✖ Error: Server connection timeout.");
        }
    }, 1500);
});

console.log("Checking server status...");
checkServerStatus
    .then(message => console.log("Promise Resolved:", message))
    .catch(err => console.error("Promise Rejected:", err));

// 2. Async/Await Example
async function performAsyncOperation() {
    try {
        console.log("Starting async task inside async/await function...");
        const result = await checkServerStatus;
        console.log("Async/Await Result:", result);
    } catch (error) {
        console.error("Async/Await Error Caught:", error);
    }
}

performAsyncOperation();
