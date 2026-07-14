// ==========================================
// Day 21: Complete Pure JavaScript Master File
// Student: Aryan Khadke
// Topics: Loops, Arrays, String Manipulation
// ==========================================

console.log("==========================================");
console.log("       DAY 21 JAVASCRIPT MASTER EXECUTION");
console.log("==========================================\n");

// --- SECTION 1: LOOPS ---
console.log("--- 1. Multiples of 3 using FOR Loop ---");
for (let i = 1; i <= 5; i++) {
    console.log(`3 x ${i} = ${3 * i}`);
}

// --- SECTION 2: ARRAYS ---
console.log("\n--- 2. Array Iteration & Processing ---");
let techStack = ["HTML5", "CSS3", "JavaScript", "Bootstrap"];
console.log("Technologies:", techStack);
techStack.push("NodeJS");
console.log("Updated Stack:", techStack);

// --- SECTION 3: STRINGS ---
console.log("\n--- 3. String Methods ---");
let portfolioTitle = "Aryan Khadke Web Developer";
console.log("Uppercase Title:", portfolioTitle.toUpperCase());
console.log("Character Count:", portfolioTitle.length);
console.log("\n=== Day 21 Script Finished Execution ===");
