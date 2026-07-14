// ==========================================
// Day 30: Expandable User Directory Card (`More Info`)
// Student: Aryan Khadke
// ==========================================

import React, { useState } from 'react';

export function UserDirectoryCard({ member }) {
    const [expanded, setExpanded] = useState(false);

    return (
        <div className="card-glass p-4 rounded-4 border border-secondary d-flex flex-column justify-content-between h-100" style={{ background: 'rgba(22, 28, 45, 0.75)' }}>
            <div className="d-flex align-items-center gap-3 mb-4">
                <div 
                    className="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold shadow-sm"
                    style={{ 
                        width: '48px', 
                        height: '48px', 
                        background: member.avatarColor,
                        fontSize: '1.25rem'
                    }}
                >
                    {member.name.charAt(0)}
                </div>
                <div>
                    <h6 className="text-white fw-bold mb-0">{member.name}</h6>
                    <small className="text-secondary" style={{ fontSize: '0.8rem' }}>{member.email}</small>
                </div>
            </div>

            {expanded && (
                <div className="p-3 mb-3 rounded bg-dark border border-secondary text-secondary small animate-fade-in">
                    <p className="mb-1"><strong>Role:</strong> {member.role}</p>
                    <p className="mb-1"><strong>Department:</strong> {member.department}</p>
                    <p className="mb-0"><strong>Location:</strong> {member.location}</p>
                </div>
            )}

            <button 
                onClick={() => setExpanded(!expanded)} 
                className="btn btn-dark w-100 py-2 border border-secondary text-light small d-flex align-items-center justify-content-center gap-2 rounded-3"
                style={{ background: 'rgba(15, 23, 42, 0.85)' }}
            >
                <span>More Info</span>
                <span style={{ transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)', transition: '0.3s' }}>▼</span>
            </button>
        </div>
    );
}
