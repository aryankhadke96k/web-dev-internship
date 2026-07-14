import React, { useState, useEffect, useMemo } from 'react';

const TEAM_MEMBERS = [
    {
        id: 1,
        name: "Rahul Kulkarni",
        email: "rahul.kulkarni@tcs.com",
        role: "Senior Full Stack Architect",
        department: "Cloud Engineering",
        location: "Pune, MH",
        avatarColor: "linear-gradient(135deg, #8b5cf6, #6366f1)",
        tech: ["React 18", "Node.js", "AWS Cloud", "Docker"]
    },
    {
        id: 2,
        name: "Amit Patil",
        email: "amit.patil@patilindustries.com",
        role: "Frontend Team Lead",
        department: "User Experience",
        location: "Mumbai, MH",
        avatarColor: "linear-gradient(135deg, #ef4444, #f97316)",
        tech: ["Vue/React", "TailwindCSS", "Next.js", "Figma"]
    },
    {
        id: 3,
        name: "Sneha Deshmukh",
        email: "sneha.deshmukh@deshmukh.ent",
        role: "Product Manager & UI Lead",
        department: "Product Strategy",
        location: "Nashik, MH",
        avatarColor: "linear-gradient(135deg, #dc2626, #e11d48)",
        tech: ["Agile/Scrum", "UX Research", "Jira", "Analytics"]
    },
    {
        id: 4,
        name: "Priya Joshi",
        email: "priya.joshi@joshiventures.com",
        role: "React Native Mobile Dev",
        department: "Mobile Ecosystems",
        location: "Pune, MH",
        avatarColor: "linear-gradient(135deg, #f59e0b, #d97706)",
        tech: ["React Native", "Swift", "Kotlin", "Firebase"]
    },
    {
        id: 5,
        name: "Rohan Shinde",
        email: "rohan.shinde@shindefoods.com",
        role: "DevOps & Infrastructure Lead",
        department: "Platform Reliability",
        location: "Kolhapur, MH",
        avatarColor: "linear-gradient(135deg, #a855f7, #d946ef)",
        tech: ["Kubernetes", "Terraform", "CI/CD Pipelines", "Linux"]
    },
    {
        id: 6,
        name: "Satish Kamble",
        email: "satish.kamble@kamblelogistics.com",
        role: "Database Administrator",
        department: "Data Architecture",
        location: "Solapur, MH",
        avatarColor: "linear-gradient(135deg, #10b981, #059669)",
        tech: ["PostgreSQL", "MongoDB Shared", "Redis Cluster", "SQL"]
    },
    {
        id: 7,
        name: "Kirti Sawant",
        email: "kirti.sawant@sawantsolutions.com",
        role: "QA Automation Lead",
        department: "Quality Assurance",
        location: "Thane, MH",
        avatarColor: "linear-gradient(135deg, #06b6d4, #0284c7)",
        tech: ["Cypress", "Playwright", "Selenium", "Jest Unit"]
    },
    {
        id: 8,
        name: "Nikhil Ranade",
        email: "nikhil.ranade@ranadepartners.in",
        role: "Backend Specialist",
        department: "API Services",
        location: "Nagpur, MH",
        avatarColor: "linear-gradient(135deg, #ec4899, #be185d)",
        tech: ["Go (Golang)", "Node/Express", "Microservices", "Kafka"]
    },
    {
        id: 9,
        name: "Geeta Rao",
        email: "geeta.rao@raoinfra.com",
        role: "Security & Compliance Architect",
        department: "Cyber Security",
        location: "Aurangabad, MH",
        avatarColor: "linear-gradient(135deg, #f43f5e, #9f1239)",
        tech: ["OAuth 2.0 / OIDC", "Penetration Testing", "Vault", "Zero Trust"]
    }
];

const DEPARTMENTS = ["All", "Cloud Engineering", "User Experience", "Product Strategy", "Mobile Ecosystems", "Platform Reliability", "Data Architecture"];

function MemberCardAdvanced({ member, isBookmarked, onToggleBookmark, onSendMessage }) {
    const [expanded, setExpanded] = useState(false);

    return (
        <div className="member-card-advanced">
            <div>
                <div className="card-top">
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        <div className="avatar-advanced" style={{ background: member.avatarColor }}>
                            <span>{member.name.charAt(0)}</span>
                            <span className="badge-online"></span>
                        </div>
                        <div className="member-info-main">
                            <span className="role-pill">{member.role}</span>
                            <h3>{member.name}</h3>
                            <a href={`mailto:${member.email}`} className="email-link">{member.email}</a>
                        </div>
                    </div>

                    <button 
                        onClick={() => onToggleBookmark(member.id)} 
                        className={`bookmark-btn ${isBookmarked ? 'bookmarked' : ''}`}
                        title="Bookmark / Favorite"
                    >
                        {isBookmarked ? '★' : '☆'}
                    </button>
                </div>

                <div className="tech-tags">
                    {member.tech.map((t, idx) => (
                        <span key={idx} className="tech-tag">{t}</span>
                    ))}
                </div>

                {expanded && (
                    <div className="expanded-box">
                        <div className="detail-row">
                            <span className="detail-label">Department</span>
                            <span className="detail-val" style={{ color: '#38bdf8' }}>{member.department}</span>
                        </div>
                        <div className="detail-row">
                            <span className="detail-label">Work Location</span>
                            <span className="detail-val">{member.location}</span>
                        </div>
                        <div className="detail-row">
                            <span className="detail-label">Security Clearance</span>
                            <span className="detail-val" style={{ color: '#10b981' }}>Level 3 (Verified)</span>
                        </div>
                    </div>
                )}
            </div>

            <div className="card-actions">
                <button onClick={() => setExpanded(!expanded)} className="btn-toggle-advanced">
                    <span>{expanded ? '▲ Collapse Info' : '▼ Expand Profile & Stats'}</span>
                </button>
                <button onClick={() => onSendMessage(member.name)} className="btn-message" title="Send Instant Message">
                    💬
                </button>
            </div>
        </div>
    );
}

export default function App() {
    const [userEmail, setUserEmail] = useState("");
    const [inputEmail, setInputEmail] = useState("");
    const [password, setPassword] = useState("");
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedDept, setSelectedDept] = useState("All");
    const [bookmarks, setBookmarks] = useState([]);
    const [toastMessage, setToastMessage] = useState(null);

    useEffect(() => {
        const saved = localStorage.getItem("ud_session_user");
        if (saved) setUserEmail(saved);
        const savedBookmarks = localStorage.getItem("ud_bookmarks");
        if (savedBookmarks) setBookmarks(JSON.parse(savedBookmarks));
    }, []);

    const triggerToast = (msg) => {
        setToastMessage(msg);
        setTimeout(() => setToastMessage(null), 3000);
    };

    const handleLogin = (e) => {
        if (e) e.preventDefault();
        const emailToSave = inputEmail.trim() || "aryankhadke2@gmail.com";
        localStorage.setItem("ud_session_user", emailToSave);
        setUserEmail(emailToSave);
        triggerToast(`🚀 Welcome back, ${emailToSave.split('@')[0]}!`);
    };

    const handleQuickDemo = () => {
        setInputEmail("aryankhadke2@gmail.com");
        setPassword("ReactVite2026!");
        localStorage.setItem("ud_session_user", "aryankhadke2@gmail.com");
        setUserEmail("aryankhadke2@gmail.com");
        triggerToast("⚡ Logged in instantly via Quick Demo!");
    };

    const handleLogout = () => {
        localStorage.removeItem("ud_session_user");
        setUserEmail("");
        setInputEmail("");
        setPassword("");
        triggerToast("🔒 Session cleared securely.");
    };

    const toggleBookmark = (id) => {
        const next = bookmarks.includes(id) 
            ? bookmarks.filter(b => b !== id) 
            : [...bookmarks, id];
        setBookmarks(next);
        localStorage.setItem("ud_bookmarks", JSON.stringify(next));
        triggerToast(bookmarks.includes(id) ? "Removed from Favorites" : "⭐ Bookmarked Member!");
    };

    const filteredMembers = useMemo(() => {
        return TEAM_MEMBERS.filter(member => {
            const matchesSearch = member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                  member.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                  member.location.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesDept = selectedDept === "All" || member.department === selectedDept;
            return matchesSearch && matchesDept;
        });
    }, [searchQuery, selectedDept]);

    if (!userEmail) {
        return (
            <div className="login-container">
                <div className="ambient-glow-1"></div>
                <div className="ambient-glow-2"></div>

                <div className="login-card">
                    <h2 className="login-title">Welcome Back</h2>
                    <p className="login-subtitle">Sign in to access your enterprise portal</p>

                    <form onSubmit={handleLogin}>
                        <div className="input-group-custom">
                            <label className="input-label">EMAIL ADDRESS</label>
                            <input 
                                type="email" 
                                className="input-field" 
                                placeholder="name@company.com"
                                value={inputEmail}
                                onChange={(e) => setInputEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="input-group-custom">
                            <label className="input-label">PASSWORD</label>
                            <input 
                                type="password" 
                                className="input-field" 
                                placeholder="••••••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        <button type="submit" className="btn-signin-advanced">Sign In Portal</button>
                    </form>

                    <button onClick={handleQuickDemo} className="btn-demo">
                        ⚡ Quick Demo Login as Aryan Khadke
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="dashboard-wrapper">
            <div className="ambient-glow-1"></div>
            <div className="ambient-glow-2"></div>

            {toastMessage && (
                <div className="custom-toast">
                    <span>✨</span>
                    <span>{toastMessage}</span>
                </div>
            )}

            <header className="ud-header-advanced">
                <div className="header-left">
                    <span className="logo-badge">UD</span>
                    <div>
                        <h1 className="app-title">UserDirectory PRO</h1>
                        <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Advanced Team Discovery Ecosystem</span>
                    </div>
                </div>

                <div className="header-stats">
                    <div className="stat-item">
                        <div className="stat-value">{TEAM_MEMBERS.length}</div>
                        <div className="stat-label">Total Experts</div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-value">{bookmarks.length}</div>
                        <div className="stat-label">Bookmarked</div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-value" style={{ color: '#10b981' }}>100%</div>
                        <div className="stat-label">System Health</div>
                    </div>
                </div>

                <div className="header-right">
                    <div className="user-pill">
                        <span className="status-dot"></span>
                        <span style={{ color: '#e2e8f0' }}>Logged in as <strong style={{ color: '#fff' }}>{userEmail}</strong></span>
                    </div>
                    <button onClick={handleLogout} className="btn-logout-advanced">Logout</button>
                </div>
            </header>

            <main>
                <div className="controls-bar">
                    <div className="search-box">
                        <span className="search-icon">🔍</span>
                        <input 
                            type="text" 
                            className="search-input" 
                            placeholder="Search by name, role (e.g. Architect), or location..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    <div className="filter-pills">
                        {DEPARTMENTS.map(dept => (
                            <button 
                                key={dept} 
                                onClick={() => setSelectedDept(dept)} 
                                className={`filter-pill ${selectedDept === dept ? 'active' : ''}`}
                            >
                                {dept}
                            </button>
                        ))}
                    </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <h2 style={{ fontFamily: 'Outfit', fontSize: '1.6rem', fontWeight: '800' }}>
                        Discover Team Members ({filteredMembers.length})
                    </h2>
                    {searchQuery && (
                        <button onClick={() => setSearchQuery("")} style={{ background: 'transparent', border: 'none', color: '#38bdf8', cursor: 'pointer', fontWeight: '600' }}>
                            ✕ Clear Search Filter
                        </button>
                    )}
                </div>

                <div className="team-grid-advanced">
                    {filteredMembers.map(member => (
                        <MemberCardAdvanced 
                            key={member.id} 
                            member={member} 
                            isBookmarked={bookmarks.includes(member.id)}
                            onToggleBookmark={toggleBookmark}
                            onSendMessage={(name) => triggerToast(`💬 Direct message session opened with ${name}!`)}
                        />
                    ))}
                </div>
            </main>
        </div>
    );
}
