import React from 'react';
import { AlertTriangle, HelpCircle, MapPin, Target } from 'lucide-react';

const ProblemSection = () => {
    const problems = [
        {
            icon: <HelpCircle size={32} color="var(--accent)" />,
            title: "Skills Uncertainty",
            desc: "Unsure which skills the industry actually requires right now."
        },
        {
            icon: <Target size={32} color="#EF4444" />,
            title: "Role Mismatch",
            desc: "Don't know which job roles actually match their current skills."
        },
        {
            icon: <MapPin size={32} color="var(--primary)" />,
            title: "No Clear Path",
            desc: "Confused about what to learn next to progress effectively."
        },
        {
            icon: <AlertTriangle size={32} color="#F59E0B" />,
            title: "Not Job-Ready",
            desc: "Lacking the practical experience to be truly employable."
        }
    ];

    return (
        <section id="problem" style={{ padding: '6rem 0', background: 'var(--bg-card)' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <span style={{
                        color: '#EF4444',
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        fontSize: '0.875rem'
                    }}>The Challenge</span>
                    <h2 style={{ marginTop: '1rem', fontSize: '2.5rem', color: 'var(--text-main)' }}>
                        Why Students Struggle to <br /> Get Hired
                    </h2>
                    <p style={{ marginTop: '1rem', maxWidth: '600px', margin: '1rem auto 0', color: 'var(--text-muted)' }}>
                        The gap between academic curriculum and industry expectations creates a massive barrier for fresh graduates.
                    </p>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '2rem'
                }}>
                    {problems.map((prob, idx) => (
                        <div key={idx} className="glass-panel" style={{
                            padding: '2rem',
                            borderRadius: '24px',
                            transition: 'transform 0.2s',
                            cursor: 'default',
                        }}
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                        >
                            <div style={{
                                background: 'var(--bg-body)',
                                width: '64px',
                                height: '64px',
                                borderRadius: '16px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginBottom: '1.5rem',
                                boxShadow: 'var(--shadow-sm)'
                            }}>
                                {prob.icon}
                            </div>
                            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', color: 'var(--text-main)' }}>{prob.title}</h3>
                            <p style={{ color: 'var(--text-muted)' }}>{prob.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProblemSection;
