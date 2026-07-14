// ==========================================
// Day 25: JavaScript OOP Inheritance & super()
// Student: Aryan Khadke
// ==========================================

// Base Parent Class
class Person {
    constructor(name, email) {
        this.name = name;
        this.email = email;
    }

    getDetails() {
        return `Name: ${this.name} | Email: ${this.email}`;
    }
}

// Derived Child Class using 'extends' and 'super'
class EngineeringStudent extends Person {
    constructor(name, email, branch, specialization) {
        super(name, email); // Calls Person constructor
        this.branch = branch;
        this.specialization = specialization;
    }

    // Method Overriding / Extension
    getDetails() {
        const baseDetails = super.getDetails();
        return `${baseDetails} | Branch: ${this.branch} (${this.specialization})`;
    }
}

console.log("=== Creating Inherited Object Instances ===");
const engStudent = new EngineeringStudent(
    "Aryan Khadke", 
    "aryan@msbte.edu.in", 
    "Computer Engineering", 
    "Web Development"
);

console.log(engStudent.getDetails());
