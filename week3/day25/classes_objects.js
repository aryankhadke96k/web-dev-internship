// ==========================================
// Day 25: JavaScript Classes & Objects (OOP)
// Student: Aryan Khadke
// ==========================================

console.log("=== 1. Defining a JS Class & Constructor ===");
class Student {
    constructor(id, name, semester) {
        this.id = id;
        this.name = name;
        this.semester = semester;
    }

    // Method inside class
    getProfile() {
        return `[ID: ${this.id}] ${this.name} - Semester ${this.semester}`;
    }

    promoteSemester() {
        this.semester += 1;
        console.log(`🎉 ${this.name} promoted to Semester ${this.semester}!`);
    }
}

// 2. Creating Object Instances using 'new'
const student1 = new Student(101, "Aryan Khadke", 4);
const student2 = new Student(102, "Sai Patil", 4);

console.log(student1.getProfile());
console.log(student2.getProfile());

student1.promoteSemester();
