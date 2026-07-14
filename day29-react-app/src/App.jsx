import React, { useState } from 'react';

function StudentProfileAdvanced() {
    return (
        <div className="card-glass-advanced">
            <span className="badge-glow">React Architect Profile</span>
            <h3 style={{ fontFamily: 'Outfit', fontSize: '1.8rem', fontWeight: '800', marginBottom: '0.4rem' }}>
                Aryan Khadke
            </h3>
            <p style={{ color: '#38bdf8', fontWeight: '600', marginBottom: '1.5rem' }}>
                Full-Stack Engineering & Frontend Architecture
            </p>

            <div style={{ background: 'rgba(7, 10, 18, 0.7)', padding: '1.25rem', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', fontSize: '0.9rem' }}>
                    <span style={{ color: '#94a3b8' }}>Component Architecture:</span>
                    <span style={{ color: '#10b981', fontWeight: '700' }}>Mastered (React 18)</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', fontSize: '0.9rem' }}>
                    <span style={{ color: '#94a3b8' }}>Virtual DOM Reconciliation:</span>
                    <span style={{ color: '#38bdf8', fontWeight: '700' }}>Fiber Engine Diffing</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                    <span style={{ color: '#94a3b8' }}>State Management:</span>
                    <span style={{ color: '#a855f7', fontWeight: '700' }}>Hooks (`useState`, `useEffect`)</span>
                </div>
            </div>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.75rem', fontSize: '1rem', color: '#cbd5e1' }}>Tech Ecosystem:</h4>
            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                {['React 18', 'Vite JSX Engine', 'Virtual DOM', 'Modern Glassmorphism', 'ES6+ JavaScript', 'Fiber Architecture'].map((tech, i) => (
                    <span key={i} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '6px 14px', borderRadius: '8px', fontSize: '0.8rem', fontWeight: '600' }}>
                        {tech}
                    </span>
                ))}
            </div>
        </div>
    );
}

function VirtualDOMDiffingEngine() {
    const [renderCount, setRenderCount] = useState(1);
    const [stateVal, setStateVal] = useState("Alpha_Node_Init");
    const [lastDiffTime, setLastDiffTime] = useState(new Date().toLocaleTimeString());

    const handleReconciliation = () => {
        setRenderCount(prev => prev + 1);
        const randomStates = ["Fiber_Sync_Active", "Node_Tree_Reconciled", "JSX_Batch_Update", "Virtual_DOM_Diffed", "Memory_Tree_Optimal"];
        setStateVal(randomStates[Math.floor(Math.random() * randomStates.length)]);
        setLastDiffTime(new Date().toLocaleTimeString());
    };

    return (
        <div className="card-glass-advanced" style={{ borderTop: '4px solid #38bdf8' }}>
            <span className="badge-glow" style={{ background: 'rgba(56, 189, 248, 0.15)', borderColor: '#38bdf8', color: '#38bdf8' }}>
                FIBER ENGINE LIVE DIFFING
            </span>
            <h3 style={{ fontFamily: 'Outfit', fontSize: '1.8rem', fontWeight: '800', marginBottom: '0.5rem' }}>
                Virtual DOM Reconciliation Visualizer
            </h3>
            <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '1.5rem', lineHeight: '1.5' }}>
                Trigger an instant React state change to observe how Virtual DOM diffs changes in memory and only patches the exact dirty nodes without refreshing!
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ background: 'rgba(7, 10, 18, 0.8)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.06)', textAlign: 'center' }}>
                    <div style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Render Cycles</div>
                    <div style={{ fontSize: '2.2rem', fontWeight: '800', color: '#38bdf8', marginTop: '0.2rem' }}>#{renderCount}</div>
                </div>
                <div style={{ background: 'rgba(7, 10, 18, 0.8)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.06)', textAlign: 'center' }}>
                    <div style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Last Diff Timestamp</div>
                    <div style={{ fontSize: '1.3rem', fontWeight: '700', color: '#e2e8f0', marginTop: '0.6rem' }}>{lastDiffTime}</div>
                </div>
            </div>

            <div className="code-box">
                // Virtual DOM Memory State<br/>
                &lt;RootFiberNode id="001" state="<strong>{stateVal}</strong>" renderCycle={renderCount} /&gt;<br/>
                &nbsp;&nbsp;&lt;DiffPatch target="DOM_Update" efficiency="99.8%" /&gt;
            </div>

            <div style={{ margin: '1.5rem 0' }}>
                <div className="tree-node">
                    <span>DOM Node 1: &lt;App /&gt;</span>
                    <span style={{ color: '#10b981', fontWeight: '700' }}>✔ Stable</span>
                </div>
                <div className={`tree-node ${renderCount % 2 === 0 ? 'highlight' : ''}`}>
                    <span>DOM Node 2: &lt;VirtualDOMDiffingEngine /&gt;</span>
                    <span style={{ fontWeight: '700' }}>{renderCount % 2 === 0 ? '⚡ Reconciling...' : '✔ Diff Complete'}</span>
                </div>
                <div className="tree-node">
                    <span>DOM Node 3: &lt;StudentProfileAdvanced /&gt;</span>
                    <span style={{ color: '#10b981', fontWeight: '700' }}>✔ Stable (No Re-render)</span>
                </div>
            </div>

            <button onClick={handleReconciliation} className="btn-trigger">
                ⚡ Trigger Fiber Re-Render & Diff
            </button>
        </div>
    );
}

export default function App() {
    return (
        <div className="container-advanced">
            <div className="ambient-glow-1"></div>
            <div className="ambient-glow-2"></div>

            <header className="header-glass">
                <span className="badge-glow">DAY 29 REACT ARCHITECTURE</span>
                <h1 className="title-main">Vite + React Component Hierarchy & Virtual DOM</h1>
                <p className="subtitle">Advanced Engineering Practice | Student: Aryan Khadke</p>
            </header>

            <div className="grid-advanced">
                <VirtualDOMDiffingEngine />
                <StudentProfileAdvanced />
            </div>
        </div>
    );
}
