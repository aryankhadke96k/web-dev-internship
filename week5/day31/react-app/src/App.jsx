import React, { useState, useMemo } from 'react';

function AdvancedCounterModule() {
    const [count, setCount] = useState(0);
    const [history, setHistory] = useState([0]);

    const updateCount = (newVal) => {
        const bounded = Math.max(0, newVal);
        setCount(bounded);
        setHistory(prev => [bounded, ...prev.slice(0, 5)]);
    };

    return (
        <div className="card-glass-advanced">
            <span className="badge-glow">React `useState` Engine</span>
            <h3 style={{ fontFamily: 'Outfit', fontSize: '1.8rem', fontWeight: '800', marginBottom: '0.5rem' }}>
                Interactive State Controller
            </h3>
            <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '1rem' }}>
                Demonstrating immediate batch rendering, multi-step mutations, and state history logging.
            </p>

            <div className="counter-display">{count}</div>

            <div className="btn-group-counter">
                <button onClick={() => updateCount(count - 10)} className="btn-counter">-10</button>
                <button onClick={() => updateCount(count - 1)} className="btn-counter" style={{ borderColor: '#ef4444', color: '#ef4444' }}>-1</button>
                <button onClick={() => updateCount(0)} className="btn-counter" style={{ fontSize: '0.9rem' }}>Reset (0)</button>
                <button onClick={() => updateCount(count + 1)} className="btn-counter" style={{ borderColor: '#10b981', color: '#10b981' }}>+1</button>
                <button onClick={() => updateCount(count + 10)} className="btn-counter">+10</button>
                <button onClick={() => updateCount(count * 2)} className="btn-counter" style={{ background: 'linear-gradient(135deg, #a855f7, #ec4899)' }}>×2 Double</button>
            </div>

            <div style={{ background: 'rgba(7, 10, 18, 0.75)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.06)' }}>
                <span style={{ fontSize: '0.8rem', color: '#64748b', display: 'block', marginBottom: '0.5rem' }}>RECENT STATE MUTATION TRAJECTORY:</span>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {history.map((val, idx) => (
                        <span key={idx} style={{ background: idx === 0 ? 'rgba(56, 189, 248, 0.2)' : 'rgba(255, 255, 255, 0.05)', color: idx === 0 ? '#38bdf8' : '#94a3b8', padding: '4px 10px', borderRadius: '8px', fontSize: '0.85rem', fontWeight: '700' }}>
                            {val} {idx === 0 && '(Current)'}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}

function AdvancedTaskManager() {
    const [tasks, setTasks] = useState([
        { id: 1, title: "Master React Hooks (`useState`, `useEffect`, `useMemo`)", completed: true, priority: "High" },
        { id: 2, title: "Implement array `.map()` with unique stable key props", completed: true, priority: "Medium" },
        { id: 3, title: "Build advanced cyber-glassmorphic enterprise layouts", completed: false, priority: "High" },
        { id: 4, title: "Deploy full Vite architecture to production servers", completed: false, priority: "Normal" }
    ]);
    const [inputVal, setInputVal] = useState("");
    const [priorityVal, setPriorityVal] = useState("Medium");
    const [filterStatus, setFilterStatus] = useState("All");

    const handleAddTask = (e) => {
        e.preventDefault();
        if (!inputVal.trim()) return;
        setTasks([{ id: Date.now(), title: inputVal.trim(), completed: false, priority: priorityVal }, ...tasks]);
        setInputVal("");
    };

    const toggleTask = (id) => {
        setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    };

    const deleteTask = (e, id) => {
        e.stopPropagation();
        setTasks(tasks.filter(t => t.id !== id));
    };

    const filteredTasks = useMemo(() => {
        if (filterStatus === "Active") return tasks.filter(t => !t.completed);
        if (filterStatus === "Completed") return tasks.filter(t => t.completed);
        return tasks;
    }, [tasks, filterStatus]);

    return (
        <div className="card-glass-advanced">
            <span className="badge-glow" style={{ background: 'rgba(236, 72, 153, 0.15)', borderColor: '#ec4899', color: '#ec4899' }}>
                DYNAMIC LIST RECONCILIATION
            </span>
            <h3 style={{ fontFamily: 'Outfit', fontSize: '1.8rem', fontWeight: '800', marginBottom: '1.25rem' }}>
                React Hooks Task Platform
            </h3>

            <form onSubmit={handleAddTask} style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                <input 
                    type="text" 
                    className="input-task" 
                    placeholder="Enter new architecture objective..."
                    value={inputVal}
                    onChange={(e) => setInputVal(e.target.value)}
                />
                <select 
                    value={priorityVal} 
                    onChange={(e) => setPriorityVal(e.target.value)}
                    style={{ background: 'rgba(7, 10, 18, 0.85)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '0.85rem', borderRadius: '12px' }}
                >
                    <option value="High">🔥 High Priority</option>
                    <option value="Medium">⚡ Medium Priority</option>
                    <option value="Normal">💡 Normal Priority</option>
                </select>
                <button type="submit" className="btn-add-task">Add Objective</button>
            </form>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {["All", "Active", "Completed"].map(status => (
                        <button 
                            key={status}
                            onClick={() => setFilterStatus(status)}
                            style={{ background: filterStatus === status ? '#38bdf8' : 'rgba(255,255,255,0.05)', color: filterStatus === status ? '#0b0f19' : '#cbd5e1', border: 'none', padding: '5px 14px', borderRadius: '8px', fontSize: '0.8rem', fontWeight: '700', cursor: 'pointer' }}
                        >
                            {status}
                        </button>
                    ))}
                </div>
                <span style={{ fontSize: '0.85rem', color: '#94a3b8' }}>
                    {tasks.filter(t => t.completed).length} of {tasks.length} Done
                </span>
            </div>

            <div>
                {filteredTasks.map(task => (
                    <div key={task.id} onClick={() => toggleTask(task.id)} className={`task-item-advanced ${task.completed ? 'done' : ''}`}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: 1 }}>
                            <span style={{ width: '22px', height: '22px', borderRadius: '6px', border: `2px solid ${task.completed ? '#10b981' : '#64748b'}`, background: task.completed ? '#10b981' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '0.8rem', fontWeight: '800' }}>
                                {task.completed && '✓'}
                            </span>
                            <span style={{ textDecoration: task.completed ? 'line-through' : 'none', color: task.completed ? '#64748b' : '#fff', fontWeight: '600', fontSize: '0.95rem' }}>
                                {task.title}
                            </span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <span className={`priority-badge priority-${task.priority}`}>
                                {task.priority}
                            </span>
                            <button 
                                onClick={(e) => deleteTask(e, task.id)} 
                                style={{ background: 'rgba(239, 68, 68, 0.15)', border: 'none', color: '#ef4444', width: '28px', height: '28px', borderRadius: '6px', cursor: 'pointer', fontWeight: '700' }}
                                title="Delete Task"
                            >
                                ✕
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default function App() {
    return (
        <div className="container-advanced">
            <div className="ambient-glow-1"></div>
            <div className="ambient-glow-2"></div>

            <header className="header-glass">
                <span className="badge-glow">DAY 31 REACT HOOKS</span>
                <h1 className="title-main">State Engine (`useState`) & Dynamic Task Platform</h1>
                <p className="subtitle">Advanced Engineering Practice | Student: Aryan Khadke</p>
            </header>

            <div className="grid-advanced">
                <AdvancedCounterModule />
                <AdvancedTaskManager />
            </div>
        </div>
    );
}
