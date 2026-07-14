// ==========================================
// Day 29: Master React Architecture & Virtual DOM Script
// Student: Aryan Khadke
// Topics: Virtual DOM, Component Hierarchy, Props
// ==========================================

console.log("=== DAY 29 MASTER SCRIPT INITIALIZED ===");

// Pure JS Simulation of React reconciliation and props passing for browser runners
function createReactlikeComponent(props) {
    const wrapper = document.createElement("div");
    wrapper.className = "p-4 rounded border border-secondary mb-3";
    wrapper.style.background = "rgba(15, 23, 42, 0.75)";
    
    wrapper.innerHTML = `
        <div class="d-flex justify-content-between align-items-center mb-2">
            <span class="badge bg-purple" style="background: #a855f7;">Component: <StudentCard /></span>
            <small class="text-info">Props Passed Successfully</small>
        </div>
        <h4 class="text-white fw-bold mb-1">${props.name}</h4>
        <p class="text-secondary small mb-3">Role: ${props.role} | College: ${props.college}</p>
        <div class="d-flex gap-2 flex-wrap">
            ${props.badges.map(b => `<span class="badge bg-info text-dark">${b}</span>`).join("")}
        </div>
    `;
    return wrapper;
}

function mountComponentHierarchy(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = "";
    
    const card1 = createReactlikeComponent({
        name: "Aryan Khadke",
        role: "React Frontend Engineer (Intern)",
        college: "MSBTE Poly/Engg",
        badges: ["Virtual DOM", "JSX Syntax", "Props Transfer", "Component Reuse"]
    });

    const card2 = createReactlikeComponent({
        name: "Sai Patil",
        role: "UI/UX & Component Designer",
        college: "MSBTE Poly/Engg",
        badges: ["Design Systems", "State Flow", "Reusable Cards"]
    });

    container.appendChild(card1);
    container.appendChild(card2);
}
