// ==========================================
// Day 26: Advanced Console Debugging Techniques
// Student: Aryan Khadke
// ==========================================

console.log("=== 1. console.table() for Structured Data ===");
const studentsList = [
    { id: 101, name: "Aryan Khadke", branch: "Computer", marks: 88 },
    { id: 102, name: "Sai Patil", branch: "IT", marks: 92 },
    { id: 103, name: "Rahul Deshmukh", branch: "ENTC", marks: 78 }
];

// Display array of objects cleanly in tabular format inside DevTools
console.table(studentsList);

console.log("\n=== 2. console.group() for Grouped Logs ===");
console.group("Student Profile Verification (#101)");
console.log("Name: Aryan Khadke");
console.log("Status: Enrolled & Active");
console.log("Internship: Web Development");
console.groupEnd();

console.log("\n=== 3. console.time() Performance Tracking ===");
console.time("LoopExecutionTime");
let sum = 0;
for (let i = 0; i < 100000; i++) {
    sum += i;
}
console.timeEnd("LoopExecutionTime");
