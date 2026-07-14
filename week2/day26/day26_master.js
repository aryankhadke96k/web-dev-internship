// ==========================================
// Day 26: Complete Error Handling & Storage Master Script
// Student: Aryan Khadke
// Topics: try/catch/finally, Custom Errors, LocalStorage
// ==========================================

console.log("=== DAY 26 DEBUGGING & STORAGE MASTER SCRIPT INITIALIZED ===");

// 1. Error Handling Calculation Logic for UI
function performSafeDivision(num1, num2) {
    try {
        if (isNaN(num1) || isNaN(num2)) {
            throw new Error("Both inputs must be valid numeric values!");
        }
        if (num2 === 0) {
            throw new Error("Mathematical Error: Division by zero is strictly disallowed!");
        }
        const res = (num1 / num2).toFixed(2);
        return { success: true, result: res, message: "✔ Calculation succeeded without exceptions." };
    } catch (err) {
        return { success: false, result: "N/A", message: `✖ Caught Exception: ${err.message}` };
    } finally {
        console.log(`[try/catch execution completed for inputs: ${num1}, ${num2}]`);
    }
}

// 2. Persistent Notes Manager with LocalStorage
const STORAGE_KEY = "aryan_persistent_notes_day26";

function getPersistentNotes() {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [
        { id: Date.now(), text: "Mastered try/catch error handling in JS", time: new Date().toLocaleTimeString() },
        { id: Date.now() + 1, text: "Learned JSON.stringify and JSON.parse for localStorage", time: new Date().toLocaleTimeString() }
    ];
}

function savePersistentNote(noteText) {
    const notes = getPersistentNotes();
    notes.unshift({
        id: Date.now(),
        text: noteText,
        time: new Date().toLocaleTimeString()
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    renderNotes("notesContainer");
}

function deletePersistentNote(id) {
    let notes = getPersistentNotes();
    notes = notes.filter(n => n.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    renderNotes("notesContainer");
}

function renderNotes(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const notes = getPersistentNotes();
    container.innerHTML = "";

    if (notes.length === 0) {
        container.innerHTML = `<div class="col-12 text-center text-secondary py-4">No persistent notes found. Add a note to store it in browser localStorage!</div>`;
        return;
    }

    notes.forEach((note, idx) => {
        container.innerHTML += `
            <div class="col-md-6">
                <div class="p-3 rounded border border-secondary h-100 d-flex flex-column justify-content-between" style="background: rgba(15, 23, 42, 0.75);">
                    <div>
                        <div class="d-flex justify-content-between align-items-center mb-2">
                            <span class="badge bg-info text-dark">Stored Note #${idx + 1}</span>
                            <small class="text-secondary">${note.time}</small>
                        </div>
                        <p class="text-white mb-2">${note.text}</p>
                    </div>
                    <div class="text-end border-top border-secondary pt-2 mt-2">
                        <button class="btn btn-sm btn-outline-danger" onclick="deletePersistentNote(${note.id})">Delete from Storage</button>
                    </div>
                </div>
            </div>
        `;
    });
}
