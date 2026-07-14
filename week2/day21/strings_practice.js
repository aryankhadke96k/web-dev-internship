// ==========================================
// Day 21: JavaScript Strings Practice
// Student: Aryan Khadke
// ==========================================

console.log("=== 1. String Properties & Case Formatting ===");
let studentName = "Aryan Khadke";
console.log("Original String:", studentName);
console.log("Length:", studentName.length);
console.log("Uppercase:", studentName.toUpperCase());
console.log("Lowercase:", studentName.toLowerCase());

console.log("\n=== 2. Substrings & Slicing ===");
let courseTitle = "Web Development Internship";
let firstWord = courseTitle.slice(0, 3);
let secondWord = courseTitle.slice(4, 15);
console.log("Full Course Title:", courseTitle);
console.log("First Word (slice 0,3):", firstWord);
console.log("Second Word (slice 4,15):", secondWord);

console.log("\n=== 3. String Replacements ===");
let updatedTitle = courseTitle.replace("Internship", "Masterclass");
console.log("After replace:", updatedTitle);
