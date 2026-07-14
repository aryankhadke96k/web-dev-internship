// ==========================================
// MSBTE Student Portal JavaScript Logic
// Day 21 Project: Take 5 Users, Fetch by ID, Show Courses & Announcements
// ==========================================

// 1. Array of 5 Students (Student, Id, Courses)
const studentsList = [
    {
        id: 101,
        name: "Sai Patil",
        courses: ["HTML", "Javascript", "Css", "React"],
        department: "Computer Engineering"
    },
    {
        id: 102,
        name: "Aryan Khadke",
        courses: ["HTML5", "CSS3", "JavaScript", "Bootstrap 5"],
        department: "Information Technology"
    },
    {
        id: 103,
        name: "Rohan Deshmukh",
        courses: ["Python", "JavaScript", "SQL", "React"],
        department: "Computer Engineering"
    },
    {
        id: 104,
        name: "Sneha Shinde",
        courses: ["HTML", "Css", "NodeJS", "Express"],
        department: "AI & Data Science"
    },
    {
        id: 105,
        name: "Aditya Pawar",
        courses: ["React", "Javascript", "UI/UX Design", "Git"],
        department: "Computer Engineering"
    }
];

// 2. Announcements Mapping by Course
const courseAnnouncements = {
    "HTML": "HTML Semantic layout quiz on Monday.",
    "HTML5": "HTML5 Canvas practical submission due.",
    "Javascript": "JavaScript DOM manipulation evaluation tomorrow.",
    "JavaScript": "JS ES6 Functions practical test on Thursday.",
    "Css": "CSS Flexbox & Grid responsive layout workshop.",
    "CSS3": "CSS3 Animations showcase competition.",
    "React": "React Component & State mini-project review.",
    "Bootstrap 5": "Bootstrap 5 UI framework practice lab.",
    "Python": "Python scripts submission by weekend."
};

// 3. Fetch Student Details Function
function fetchStudentDetails(manualId = null) {
    let searchId = manualId;
    if (searchId === null) {
        searchId = Number(document.getElementById("studentIdInput").value);
    } else {
        document.getElementById("studentIdInput").value = searchId;
    }

    // Find Student in Array
    const student = studentsList.find(s => s.id === searchId);

    const welcomeHeading = document.getElementById("welcomeHeading");
    const coursesContainer = document.getElementById("coursesList");
    const announcementsContainer = document.getElementById("announcementsList");
    const detailsCard = document.getElementById("detailsCard");

    if (!student) {
        // If ID not found
        welcomeHeading.innerHTML = `<span class="text-warning">Student ID ${searchId} Not Found!</span>`;
        detailsCard.innerHTML = `<p class="text-secondary mb-0">Please enter a valid Student ID between 101 and 105.</p>`;
        return;
    }

    // Update Main Welcome Area
    welcomeHeading.innerHTML = `Welcome ${student.name}!`;

    detailsCard.innerHTML = `
        <div class="d-flex justify-content-between align-items-center mb-3">
            <span class="badge bg-info text-dark px-3 py-2">ID: ${student.id}</span>
            <span class="text-secondary">${student.department}</span>
        </div>
        <h4 class="text-white fw-bold mb-2">${student.name}</h4>
        <p class="text-secondary mb-0">Total Enrolled Courses: <strong class="text-info">${student.courses.length}</strong></p>
    `;

    // Update Left Sidebar Courses
    coursesContainer.innerHTML = "";
    student.courses.forEach(course => {
        coursesContainer.innerHTML += `<div class="course-item">${course}</div>`;
    });

    // Update Right Sidebar Announcements (Main + Course specific)
    announcementsContainer.innerHTML = `
        <div class="announcement-card">
            <div class="announcement-title text-warning">Exam Next Week</div>
            <small class="text-secondary">Mid-semester online MCQ test schedule published.</small>
        </div>
        <div class="announcement-card">
            <div class="announcement-title text-info">Project Deadline Friday</div>
            <small class="text-secondary">Submit Day 21 JavaScript portal practice repo.</small>
        </div>
    `;

    // Add Course Specific Announcements
    student.courses.forEach(course => {
        if (courseAnnouncements[course]) {
            announcementsContainer.innerHTML += `
                <div class="announcement-card">
                    <div class="announcement-title">${course} Update</div>
                    <small class="text-secondary">${courseAnnouncements[course]}</small>
                </div>
            `;
        }
    });
}

// Load default student (101 - Sai Patil) on startup
window.onload = function() {
    fetchStudentDetails(101);
};
