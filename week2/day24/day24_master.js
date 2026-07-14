// ==========================================
// Day 24: Complete Asynchronous JS & API Master Script
// Student: Aryan Khadke
// Topics: setTimeout, setInterval, Promises, async/await, fetch
// ==========================================

console.log("=== DAY 24 ASYNC MASTER SCRIPT INITIALIZED ===");

// 1. Digital Clock & Timer Logic for UI
let liveClockInterval = null;

function startLiveClock(displayId) {
    const clockElem = document.getElementById(displayId);
    if (!clockElem) return;

    if (liveClockInterval) clearInterval(liveClockInterval);

    liveClockInterval = setInterval(() => {
        const now = new Date();
        clockElem.innerText = now.toLocaleTimeString();
    }, 1000);
}

// 2. Async API Fetch Logic for UI
async function loadApiPosts(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = `<div class="col-12 text-center text-info py-4">⏳ Fetching live posts from REST API...</div>`;

    try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=4");
        const posts = await res.json();

        container.innerHTML = "";
        posts.forEach(post => {
            container.innerHTML += `
                <div class="col-md-6">
                    <div class="p-3 rounded border border-secondary h-100 d-flex flex-column justify-content-between" style="background: rgba(15, 23, 42, 0.7);">
                        <div>
                            <span class="badge bg-purple mb-2" style="background: #a855f7;">Post #${post.id}</span>
                            <h6 class="text-white fw-bold text-capitalize">${post.title}</h6>
                            <p class="text-secondary small mb-3">${post.body}</p>
                        </div>
                        <small class="text-info">✔ Verified API Data</small>
                    </div>
                </div>
            `;
        });
    } catch (err) {
        container.innerHTML = `<div class="col-12 text-center text-danger py-4">✖ Failed to load API data: ${err.message}</div>`;
    }
}
