// ==========================================
// Day 21: JavaScript Arrays Practice
// Student: Aryan Khadke
// ==========================================

console.log("=== 1. Declaring and Accessing Arrays ===");
let programmingLanguages = ["HTML5", "CSS3", "Bootstrap 5", "JavaScript", "Python"];
console.log("Full Array:", programmingLanguages);
console.log("First Language:", programmingLanguages[0]);
console.log("Array Length:", programmingLanguages.length);

console.log("\n=== 2. Array Methods (push, pop) ===");
programmingLanguages.push("ReactJS");
console.log("After push('ReactJS'):", programmingLanguages);

let removedItem = programmingLanguages.pop();
console.log("After pop():", programmingLanguages, "| Removed:", removedItem);

console.log("\n=== 3. Iterating Array using For Loop ===");
for (let i = 0; i < programmingLanguages.length; i++) {
    console.log(`Index ${i}: ${programmingLanguages[i]}`);
}

console.log("\n=== 4. Calculating Average Marks from Array ===");
let studentMarks = [85, 92, 78, 90, 88];
let totalMarks = 0;

for (let mark of studentMarks) {
    totalMarks += mark;
}

let avg = totalMarks / studentMarks.length;
console.log("Marks List:", studentMarks);
console.log("Total Marks:", totalMarks);
console.log("Average Marks:", avg.toFixed(2));
