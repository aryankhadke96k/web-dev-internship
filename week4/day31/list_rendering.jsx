// ==========================================
// Day 31: Dynamic List Rendering (`map` with `key`)
// Student: Aryan Khadke
// ==========================================

import React, { useState } from 'react';

export function DynamicTaskManager() {
    const [tasks, setTasks] = useState([
        { id: 101, title: "Learn React useState & Events", completed: true },
        { id: 102, title: "Master Array .map() inside JSX", completed: false },
        { id: 103, title: "Build glassmorphism React dashboards", completed: false }
    ]);
    const [inputVal, setInputVal] = useState("");

    const handleAddTask = (e) => {
        e.preventDefault();
        if (!inputVal.trim()) return;
        setTasks([...tasks, { id: Date.now(), title: inputVal.trim(), completed: false }]);
        setInputVal("");
    };

    const toggleTask = (id) => {
        setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    };

    return (
        <div className="card-glass p-4 rounded border border-secondary my-3">
            <h4 className="text-white fw-bold mb-3">Dynamic List & Event Management</h4>
            <form onSubmit={handleAddTask} className="d-flex gap-2 mb-4">
                <input 
                    type="text" 
                    value={inputVal} 
                    onChange={(e) => setInputVal(e.target.value)}
                    className="form-control" 
                    placeholder="Enter new dynamic task..." 
                />
                <button type="submit" className="btn btn-primary-glow">Add</button>
            </form>

            <div className="d-flex flex-column gap-2">
                {tasks.map(task => (
                    <div 
                        key={task.id} 
                        onClick={() => toggleTask(task.id)}
                        className="p-3 rounded border border-secondary d-flex justify-content-between align-items-center"
                        style={{ 
                            background: task.completed ? 'rgba(16, 185, 129, 0.15)' : 'rgba(15, 23, 42, 0.85)',
                            cursor: 'pointer' 
                        }}
                    >
                        <span className={task.completed ? 'text-decoration-line-through text-secondary' : 'text-white'}>
                            {task.title}
                        </span>
                        <span className={`badge ${task.completed ? 'bg-success' : 'bg-warning text-dark'}`}>
                            {task.completed ? '✔ Completed' : 'Pending'}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}
