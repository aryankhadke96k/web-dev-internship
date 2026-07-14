// ==========================================
// Day 29: Virtual DOM Concepts & React Fundamentals
// Student: Aryan Khadke
// ==========================================

console.log("=== 1. Why Virtual DOM is Faster than Real DOM ===");
console.log("- Real DOM updates trigger expensive browser reflow and repaint.");
console.log("- React maintains an in-memory Virtual DOM tree representation.");
console.log("- When state changes, React compares (Diffing Algorithm) old Virtual DOM with new Virtual DOM.");
console.log("- Only the exact changed nodes are updated in the Real DOM (Reconciliation)!");

// Conceptual illustration of JSX compilation
const virtualNode = {
    type: "div",
    props: {
        className: "user-card",
        children: [
            { type: "h4", props: { children: "Aryan Khadke" } },
            { type: "p", props: { children: "Role: React Frontend Intern" } }
        ]
    }
};

console.log("\nCompiled JSX Object Representation (Virtual Node):", virtualNode);
