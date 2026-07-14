// ==========================================
// Day 25: Master OOP Execution Script
// Student: Aryan Khadke
// Topics: Classes, Constructors, Inheritance, Encapsulation
// ==========================================

console.log("=== DAY 25 OOP MASTER SCRIPT INITIALIZED ===");

class Course {
    constructor(title, durationWeeks, instructor) {
        this.title = title;
        this.durationWeeks = durationWeeks;
        this.instructor = instructor;
    }

    getSummary() {
        return `${this.title} (${this.durationWeeks} Weeks) - By ${this.instructor}`;
    }
}

class InternshipCourse extends Course {
    constructor(title, durationWeeks, instructor, stipendAmount) {
        super(title, durationWeeks, instructor);
        this.stipendAmount = stipendAmount;
    }

    getSummary() {
        return `${super.getSummary()} | Stipend: ₹${this.stipendAmount}/month`;
    }
}

// Global array to hold dynamic OOP class objects
const activeCourses = [
    new InternshipCourse("Advanced Web Development", 6, "MSBTE Expert Team", 10000),
    new InternshipCourse("Full Stack React & Node", 8, "Tech Lead", 15000)
];

// Function to dynamically register and render OOP objects in UI
function registerNewCourseObject(title, weeks, stipend) {
    const newCourse = new InternshipCourse(title, weeks, "Aryan Khadke", stipend);
    activeCourses.push(newCourse);
    renderCourseObjects("courseContainer");
}

function renderCourseObjects(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = "";
    activeCourses.forEach((courseObj, index) => {
        container.innerHTML += `
            <div class="col-md-6">
                <div class="p-4 rounded border border-secondary h-100 d-flex flex-column justify-content-between" style="background: rgba(15, 23, 42, 0.75);">
                    <div>
                        <span class="badge bg-info text-dark mb-2">OOP Object #${index + 1}</span>
                        <h5 class="text-white fw-bold">${courseObj.title}</h5>
                        <p class="text-secondary small mb-2">Duration: <strong class="text-light">${courseObj.durationWeeks} Weeks</strong> | Lead: ${courseObj.instructor}</p>
                    </div>
                    <div class="pt-3 border-top border-secondary mt-3 d-flex justify-content-between align-items-center">
                        <span class="text-success fw-bold">₹${courseObj.stipendAmount} / mo</span>
                        <small class="text-secondary">Class: \`InternshipCourse\`</small>
                    </div>
                </div>
            </div>
        `;
    });
}
