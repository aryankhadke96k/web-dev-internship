// ==========================================
// Day 26: Browser Data Persistence (LocalStorage)
// Student: Aryan Khadke
// ==========================================

console.log("=== 1. Saving Simple Strings to localStorage ===");
localStorage.setItem("username", "AryanKhadke_MSBTE");
console.log("Saved username string to localStorage.");

// Retrieve item
const savedUser = localStorage.getItem("username");
console.log("Retrieved from localStorage:", savedUser);

console.log("\n=== 2. Saving Complex Objects & Arrays (JSON.stringify/parse) ===");
const userProfile = {
    id: 101,
    name: "Aryan Khadke",
    skills: ["JavaScript", "HTML5", "CSS3"],
    isIntern: true
};

// Convert object to JSON string before storing
localStorage.setItem("userProfile", JSON.stringify(userProfile));
console.log("Saved serialized userProfile object.");

// Retrieve and convert back to JS Object
const rawJson = localStorage.getItem("userProfile");
const parsedObject = JSON.parse(rawJson);

console.log("Parsed Object Name:", parsedObject.name);
console.log("Parsed Object Skills:", parsedObject.skills);
