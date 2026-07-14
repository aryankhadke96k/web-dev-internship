// ==========================================
// Day 29: React Functional Components & Props Syntax
// Student: Aryan Khadke
// ==========================================

import React from 'react';

// Reusable Functional Component receiving Props
export function StudentCard({ name, branch, semester, skills }) {
    return (
        <div className="card-glass p-4 rounded border border-secondary my-2">
            <h4 className="text-info fw-bold">{name}</h4>
            <p className="text-secondary mb-1">Branch: <strong className="text-light">{branch}</strong> | Semester: {semester}</p>
            <div className="d-flex gap-2 mt-2 flex-wrap">
                {skills.map((skill, index) => (
                    <span key={index} className="badge bg-primary">{skill}</span>
                ))}
            </div>
        </div>
    );
}

// Parent App Component building UI hierarchy
export default function App() {
    return (
        <div className="container py-4">
            <h2 className="text-white fw-bold">React Component Architecture Showcase</h2>
            <StudentCard 
                name="Aryan Khadke" 
                branch="Computer Engineering" 
                semester={4} 
                skills={["JavaScript ES6", "React Basics", "JSX", "CSS Glassmorphism"]} 
            />
            <StudentCard 
                name="Sai Patil" 
                branch="Information Technology" 
                semester={4} 
                skills={["HTML5", "Bootstrap 5", "DOM Manipulation"]} 
            />
        </div>
    );
}
