import React from 'react';
import { CheckCircle, BarChart2, Briefcase, Map, BookOpen } from 'lucide-react';

const SolutionSection = () => {
    const features = [
        {
            icon: <CheckCircle size={24} />,
            title: "Skill Assessment",
            desc: "AI-driven tests to benchmark your actual capabilities."
        },
        {
            icon: <BarChart2 size={24} />,
            title: "SWOT Analysis",
            desc: "Detailed breakdown of your strengths & weaknesses."
        },
        {
            icon: <Briefcase size={24} />,
            title: "Role Matching",
            desc: "Discover roles that perfectly fit your current profile."
        },
        {
            icon: <Map size={24} />,
            title: "Personalized Roadmap",
            desc: "Step-by-step guide to reach your dream job."
        },
        {
            icon: <BookOpen size={24} />,
            title: "Curated Resources",
            desc: "Top-rated courses and materials suggested for you."
        }
    ];

    return (
        <section id="features" style={{ padding: '6rem 0', background: 'var(--bg-body)' }}>
            <div className="container">
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '4rem',
                    alignItems: 'center'
                }}>
                    <div>
                        <span style={{
                            color: 'var(--primary)',
                            fontWeight: 600,
                            textTransform: 'uppercase',
                            letterSpacing: '0.05em',
                            fontSize: '0.875rem'
                        }}>Our Solution</span>
                        <h2 style={{ marginTop: '1rem', marginBottom: '2rem', fontSize: '2.5rem', color: 'var(--text-main)' }}>
                            Your Personal AI Career <br /> Coach
                        </h2>
                        <p style={{ marginBottom: '3rem', fontSize: '1.125rem', color: 'var(--text-muted)' }}>
                            SkillUpSenpai analyzes your profile and builds a custom bridge to your career goals.
                        </p>

                        <div className="flex flex-col gap-4">
                            {features.map((feat, idx) => (
                                <div key={idx} className="glass-panel flex items-center gap-4" style={{
                                    padding: '1rem',
                                    borderRadius: '16px',
                                }}>
                                    <div style={{
                                        minWidth: '40px',
                                        height: '40px',
                                        background: 'var(--bg-body)',
                                        borderRadius: '50%',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: 'var(--primary)'
                                    }}>
                                        {feat.icon}
                                    </div>
                                    <div>
                                        <h4 style={{ fontWeight: 600, marginBottom: '0.25rem', color: 'var(--text-main)' }}>{feat.title}</h4>
                                        <p style={{ fontSize: '0.875rem', margin: 0, color: 'var(--text-muted)' }}>{feat.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right visual - Roadmap Representation */}
                    <div style={{ position: 'relative' }}>
                        <div style={{
                            background: 'var(--primary)',
                            borderRadius: '32px',
                            padding: '3rem',
                            color: 'white',
                            boxShadow: 'var(--shadow-lg)'
                        }}>
                            <h3 style={{ marginBottom: '2rem', textAlign: 'center' }}>Your Journey to Full Stack Dev</h3>

                            <div className="flex flex-col gap-6">
                                {['HTML & CSS Fundamentals', 'JavaScript Deep Dive', 'React & State Management', 'Backend Integration'].map((step, i) => (
                                    <div key={i} className="flex items-center gap-4">
                                        <div style={{
                                            width: '32px',
                                            height: '32px',
                                            borderRadius: '50%',
                                            background: i < 2 ? '#34D399' : 'rgba(255,255,255,0.2)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            fontWeight: 700,
                                            fontSize: '0.875rem'
                                        }}>
                                            {i + 1}
                                        </div>
                                        <div style={{
                                            flex: 1,
                                            padding: '1rem',
                                            background: 'rgba(255,255,255,0.1)',
                                            borderRadius: '12px',
                                            backdropFilter: 'blur(4px)'
                                        }}>
                                            <div style={{ fontWeight: 600 }}>{step}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div style={{ marginTop: '2rem', textAlign: 'center' }}>
                                <button style={{
                                    background: 'white',
                                    color: 'var(--primary)',
                                    border: 'none',
                                    padding: '0.75rem 1.5rem',
                                    borderRadius: '12px',
                                    fontWeight: 600
                                }}>AI Analysis</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SolutionSection;
