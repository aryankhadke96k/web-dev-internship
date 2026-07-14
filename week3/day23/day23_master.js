// ==========================================
// Day 23: Complete Modern ES6+ Master Script
// Student: Aryan Khadke
// Topics: Arrow Functions, Template Literals, map/filter/reduce
// ==========================================

const products = [
    { name: "Laptop", price: 55000, category: "Electronics" },
    { name: "Headphones", price: 2500, category: "Accessories" },
    { name: "Keyboard", price: 1200, category: "Accessories" },
    { name: "Monitor", price: 14000, category: "Electronics" }
];

// 1. FILTER: Accessories only
const accessories = products.filter(p => p.category === "Accessories");

// 2. MAP: Get formatted price strings
const priceTags = products.map(p => `${p.name} - ₹${p.price}`);

// 3. REDUCE: Total cost of all products
const totalCost = products.reduce((sum, item) => sum + item.price, 0);

console.log("=== ES6 PRODUCT DASHBOARD ===");
console.log("All Price Tags:", priceTags);
console.log("Accessories Only:", accessories);
console.log("Total Cart Value: ₹" + totalCost);
