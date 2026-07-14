// ==========================================
// Day 24: JavaScript Timers (setTimeout & setInterval)
// Student: Aryan Khadke
// ==========================================

console.log("=== 1. setTimeout Example ===");
console.log("Timer started. Message will appear after 2 seconds...");

setTimeout(() => {
    console.log("⏰ [setTimeout] Executed exactly after 2000ms (2 seconds)!");
}, 2000);

console.log("\n=== 2. setInterval Example (Counter) ===");
let counter = 1;
const timerId = setInterval(() => {
    console.log(`⏱ [setInterval] Tick count: ${counter}`);
    counter++;

    if (counter > 3) {
        clearInterval(timerId);
        console.log("🛑 Interval cleared after 3 ticks.");
    }
}, 1000);
