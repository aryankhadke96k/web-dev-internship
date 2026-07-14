// ==========================================
// Day 25: JavaScript OOP Encapsulation & Getters/Setters
// Student: Aryan Khadke
// ==========================================

class BankAccount {
    // Private property (ES6 syntax)
    #balance;

    constructor(accountHolder, initialBalance) {
        this.accountHolder = accountHolder;
        this.#balance = initialBalance;
    }

    // Getter method to safely access balance
    getBalance() {
        return `Current Balance for ${this.accountHolder}: ₹${this.#balance}`;
    }

    // Method to modify private state with validation
    deposit(amount) {
        if (amount > 0) {
            this.#balance += amount;
            console.log(`✔ Deposited ₹${amount}. New Balance: ₹${this.#balance}`);
        } else {
            console.error("✖ Invalid deposit amount.");
        }
    }
}

const myAccount = new BankAccount("Aryan Khadke", 5000);
console.log(myAccount.getBalance());
myAccount.deposit(2500);
