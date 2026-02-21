import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Code, Cpu, Database, Layout, BarChart, Globe } from 'lucide-react';
import Navbar from '../components/Navbar';

const DashboardPage = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const navigate = useNavigate();

    const suggestions = [
        {
            title: "Full Stack Development",
            icon: <Layout size={24} color="#4F46E5" />,
            desc: "Master frontend & backend technologies."
        },
        {
            title: "Data Science",
            icon: <BarChart size={24} color="#10B981" />,
            desc: "Analyze data and build ML models."
        },
        {
            title: "AI & Machine Learning",
            icon: <Cpu size={24} color="#EF4444" />,
            desc: "Build intelligent systems and neural networks."
        },
        {
            title: "Backend Engineering",
            icon: <Database size={24} color="#F59E0B" />,
            desc: "Scalable server-side architecture."
        },
        {
            title: "Mobile App Dev",
            icon: <Globe size={24} color="#3B82F6" />,
            desc: "Create apps for iOS and Android."
        },
        {
            title: "DevOps & Cloud",
            icon: <Code size={24} color="#8B5CF6" />,
            desc: "CI/CD, Docker, Kubernetes, and AWS."
        }
    ];

    return (
        <>
            <Navbar />
            <div style={{
                minHeight: 'calc(100vh - 80px)',
                padding: '4rem 0',
                background: 'var(--bg-body)'
            }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <h1 style={{ fontSize: '3rem', marginBottom: '1.5rem', color: 'var(--text-main)' }}>
                            What do you want to <br />
                            <span style={{ color: 'var(--primary)' }}>learn today?</span>
                        </h1>

                        <div style={{
                            maxWidth: '600px',
                            margin: '0 auto',
                            position: 'relative'
                        }}>
                            <Search
                                size={24}
                                style={{
                                    position: 'absolute',
                                    left: '1.5rem',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    color: 'var(--text-muted)'
                                }}
                            />
                            <input
                                type="text"
                                placeholder="Search for skills, roles, or career paths..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                style={{
                                    width: '100%',
                                    padding: '1.25rem 1.25rem 1.25rem 4rem',
                                    fontSize: '1.125rem',
                                    borderRadius: '99px',
                                    border: '1px solid var(--border)',
                                    background: 'var(--bg-card)',
                                    color: 'var(--text-main)',
                                    outline: 'none',
                                    boxShadow: 'var(--shadow-md)'
                                }}
                            />
                        </div>
                    </div>

                    <div style={{ marginBottom: '2rem' }}>
                        <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--text-main)' }}>Suggested Paths</h2>
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                            gap: '2rem'
                        }}>
                            {suggestions.map((item, idx) => (
                                <div
                                    key={idx}
                                    className="glass-panel"
                                    onClick={() => navigate(`/quiz/${item.title.toLowerCase().replace(/\s+/g, '-')}`)}
                                    style={{
                                        padding: '2rem',
                                        borderRadius: '20px',
                                        display: 'flex',
                                        alignItems: 'flex-start',
                                        gap: '1rem',
                                        cursor: 'pointer',
                                        transition: 'transform 0.2s',
                                        background: 'var(--bg-card)' // Override glass-panel bg for solid look if preferred, or keep transparent
                                    }}
                                    onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                                    onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                                >
                                    <div style={{
                                        padding: '0.75rem',
                                        background: 'var(--bg-body)',
                                        borderRadius: '12px',
                                        display: 'flex'
                                    }}>
                                        {item.icon}
                                    </div>
                                    <div>
                                        <h3 style={{ fontSize: '1.125rem', marginBottom: '0.25rem', fontWeight: 600, color: 'var(--text-main)' }}>{item.title}</h3>
                                        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default DashboardPage;
