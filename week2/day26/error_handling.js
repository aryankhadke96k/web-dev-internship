// ==========================================
// Day 26: JavaScript Error Handling (try/catch/finally)
// Student: Aryan Khadke
// ==========================================

console.log("=== 1. Basic try/catch/finally Example ===");

try {
    console.log("Attempting critical operation...");
    // Intentionally accessing undefined variable to trigger error
    let result = nonExistentVariable * 5;
    console.log("Result:", result);
} catch (error) {
    console.error("✖ Caught Error Type:", error.name);
    console.error("✖ Error Message:", error.message);
} finally {
    console.log("✔ [finally block] This cleanup block executes regardless of success or error.");
}

console.log("\n=== 2. Throwing Custom Errors ===");
function withdrawMoney(balance, amount) {
    try {
        if (amount > balance) {
            throw new Error("Insufficient funds in account!");
        }
        if (amount <= 0) {
            throw new Error("Withdrawal amount must be greater than zero!");
        }
        balance -= amount;
        console.log(`✔ Withdrawal successful! Remaining balance: ₹${balance}`);
        return balance;
    } catch (err) {
        console.warn("⚠ Transaction Failed:", err.message);
    }
}

withdrawMoney(5000, 8000); // Triggers insufficient funds error
withdrawMoney(5000, 2000); // Successful
