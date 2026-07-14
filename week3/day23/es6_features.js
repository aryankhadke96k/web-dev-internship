// ==========================================
// Day 23: JavaScript ES6+ Modern Features
// Student: Aryan Khadke
// ==========================================

console.log("=== 1. ES6 Arrow Functions ===");
const multiply = (a, b) => a * b;
const greetStudent = name => `Welcome to ES6, ${name}!`;

console.log("Multiply 8 * 7:", multiply(8, 7));
console.log(greetStudent("Aryan Khadke"));

console.log("\n=== 2. Template Literals ===");
const student = "Aryan Khadke";
const branch = "Computer Engineering";
const bio = `Student Name: ${student} | Branch: ${branch}`;
console.log(bio);

console.log("\n=== 3. Spread Operator & Destructuring ===");
const baseSkills = ["HTML", "CSS", "JS"];
const advancedSkills = ["React", "NodeJS", ...baseSkills];
console.log("Combined Skills Array:", advancedSkills);

const [firstSkill, secondSkill] = baseSkills;
console.log("Destructured Skills -> First:", firstSkill, "| Second:", secondSkill);
