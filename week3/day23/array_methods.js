// ==========================================
// Day 23: Higher-Order Array Methods (map, filter, reduce)
// Student: Aryan Khadke
// ==========================================

const marks = [45, 82, 90, 33, 76, 58];
console.log("Original Marks:", marks);

// 1. MAP: Add 5 grace marks to all students
const gracedMarks = marks.map(mark => mark + 5);
console.log("After Grace Marks (+5):", gracedMarks);

// 2. FILTER: Get only passing marks (>= 40)
const passingMarks = marks.filter(mark => mark >= 40);
console.log("Passing Marks (>= 40):", passingMarks);

// 3. REDUCE: Calculate total marks
const totalMarks = marks.reduce((acc, curr) => acc + curr, 0);
console.log("Total Marks Sum:", totalMarks);
console.log("Average Marks:", (totalMarks / marks.length).toFixed(2));
