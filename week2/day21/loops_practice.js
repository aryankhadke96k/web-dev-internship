// ==========================================
// Day 21: JavaScript Loops Practice
// Student: Aryan Khadke
// ==========================================

console.log("=== 1. FOR LOOP: Print Numbers 1 to 10 ===");
for (let i = 1; i <= 10; i++) {
    console.log("Number:", i);
}

console.log("\n=== 2. FOR LOOP: Multiplication Table of 5 ===");
let tableNum = 5;
for (let i = 1; i <= 10; i++) {
    console.log(`${tableNum} x ${i} = ${tableNum * i}`);
}

console.log("\n=== 3. WHILE LOOP: Sum of First 10 Natural Numbers ===");
let count = 1;
let totalSum = 0;
while (count <= 10) {
    totalSum += count;
    count++;
}
console.log("Total Sum of 1 to 10 is:", totalSum);

console.log("\n=== 4. DO-WHILE LOOP: Print Even Numbers up to 10 ===");
let num = 2;
do {
    console.log("Even Number:", num);
    num += 2;
} while (num <= 10);
