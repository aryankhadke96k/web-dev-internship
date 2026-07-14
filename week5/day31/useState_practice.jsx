// ==========================================
// Day 31: React State Management (useState Hook)
// Student: Aryan Khadke
// ==========================================

import React, { useState } from 'react';

export function InteractiveCounter() {
    // Declaring state variable 'count' with updater function 'setCount'
    const [count, setCount] = useState(0);
    const [status, setStatus] = useState("Ready");

    const handleIncrement = () => {
        setCount(prev => prev + 1);
        setStatus("Incremented state value");
    };

    const handleDecrement = () => {
        if (count > 0) {
            setCount(prev => prev - 1);
            setStatus("Decremented state value");
        } else {
            setStatus("Cannot drop below zero!");
        }
    };

    return (
        <div className="card-glass p-4 rounded border border-info my-3">
            <h4 className="text-white fw-bold">React `useState` Counter Module</h4>
            <p className="text-secondary small">State triggers immediate Virtual DOM re-render without page reload.</p>
            <div className="d-flex align-items-center gap-4 my-3">
                <button onClick={handleDecrement} className="btn btn-outline-danger px-4 fw-bold">-</button>
                <span className="display-5 fw-bold text-info">{count}</span>
                <button onClick={handleIncrement} className="btn btn-primary-glow px-4 fw-bold">+</button>
            </div>
            <span className="badge bg-dark border border-secondary text-light">{status}</span>
        </div>
    );
}
