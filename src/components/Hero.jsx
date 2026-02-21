import React from 'react';
import { ArrowRight, PlayCircle } from 'lucide-react';

const Hero = () => {
    return (
        <section style={{ padding: '6rem 0 4rem', position: 'relative', overflow: 'hidden' }}>
            {/* Decorative blobs */}
            <div style={{
                position: 'absolute',
                top: '-10%',
                right: '-5%',
                width: '600px',
                height: '600px',
                background: 'radial-gradient(circle, rgba(79, 70, 229, 0.1) 0%, rgba(0,0,0,0) 70%)',
                borderRadius: '50%',
                zIndex: -1
            }} />

            <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
                <div>
                    <div style={{
                        display: 'inline-block',
                        padding: '0.5rem 1rem',
                        background: 'rgba(79, 70, 229, 0.1)',
                        color: 'var(--primary)',
                        borderRadius: '99px',
                        fontSize: '0.875rem',
                        fontWeight: 600,
                        marginBottom: '1.5rem'
                    }}>
                        🚀 Launch your career today
                    </div>
                    <h1 style={{
                        fontSize: '4rem',
                        letterSpacing: '-0.03em',
                        marginBottom: '1.5rem',
                        color: 'var(--text-main)'
                    }}>
                        Bridge the Gap Between <br />
                        <span style={{ color: 'var(--primary)' }}>Education & Industry</span>
                    </h1>
                    <p style={{ fontSize: '1.25rem', marginBottom: '2.5rem', maxWidth: '500px', lineHeight: 1.6, color: 'var(--text-muted)' }}>
                        Don't let the skills gap hold you back. Get a personalized roadmap, assess your skills, and become job-ready with AI-driven insights.
                    </p>

                    <div className="flex gap-4">
                        <a href="/dashboard" style={{ textDecoration: 'none' }}>
                            <button style={{
                                backgroundColor: 'var(--primary)',
                                color: 'white',
                                padding: '1rem 2rem',
                                borderRadius: '12px',
                                border: 'none',
                                fontSize: '1rem',
                                fontWeight: 600,
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                boxShadow: '0 4px 14px 0 rgba(79, 70, 229, 0.39)',
                                cursor: 'pointer'
                            }}>
                                Start Your Journey <ArrowRight size={20} />
                            </button>
                        </a>
                        <button style={{
                            backgroundColor: 'var(--bg-card)',
                            color: 'var(--text-main)',
                            padding: '1rem 2rem',
                            borderRadius: '12px',
                            border: '1px solid var(--border)',
                            fontSize: '1rem',
                            fontWeight: 600,
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem'
                        }}>
                            <PlayCircle size={20} /> Watch Demo
                        </button>
                    </div>
                </div>

                {/* Right side visual - Abstract Dashboard Card Representation */}
                <div style={{ position: 'relative' }}>
                    <div className="glass-panel" style={{
                        borderRadius: '24px',
                        padding: '2rem',
                        transform: 'rotate(-2deg)',
                    }}>
                        <div className="flex justify-between items-center" style={{ marginBottom: '2rem' }}>
                            <div>
                                <h4 style={{ fontSize: '1.1rem', marginBottom: '0.25rem', color: 'var(--text-main)' }}>Your Skill Profile</h4>
                                <p style={{ fontSize: '0.875rem', color: 'var(--secondary)' }}>● AI Analysis Complete</p>
                            </div>
                            <div style={{ width: '40px', height: '40px', background: 'var(--bg-body)', borderRadius: '50%' }}></div>
                        </div>

                        <div className="flex gap-4 mb-6">
                            {['React', 'Node.js', 'System Design'].map((skill, i) => (
                                <div key={i} style={{
                                    padding: '0.5rem 1rem',
                                    background: i === 0 ? 'var(--primary)' : 'var(--bg-body)',
                                    color: i === 0 ? 'white' : 'var(--text-main)',
                                    borderRadius: '8px',
                                    fontSize: '0.9rem',
                                    fontWeight: 500
                                }}>
                                    {skill}
                                </div>
                            ))}
                        </div>

                        <div style={{
                            background: 'var(--bg-body)',
                            padding: '1.5rem',
                            borderRadius: '16px',
                            border: '1px dashed var(--border)'
                        }}>
                            <div className="flex justify-between mb-2">
                                <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-main)' }}>Job Readiness</span>
                                <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--primary)' }}>78%</span>
                            </div>
                            <div style={{ width: '100%', height: '8px', background: 'var(--border)', borderRadius: '4px', overflow: 'hidden' }}>
                                <div style={{ width: '78%', height: '100%', background: 'var(--primary)' }}></div>
                            </div>
                            <p style={{ marginTop: '1rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>2 more modules to reach Senior Level requirements.</p>
                        </div>
                    </div>

                    {/* Floating Card */}
                    <div className="glass-panel" style={{
                        position: 'absolute',
                        bottom: '-20px',
                        right: '-20px',
                        padding: '1.5rem',
                        borderRadius: '20px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1rem',
                        minWidth: '240px',
                    }}>
                        <div style={{
                            width: '48px',
                            height: '48px',
                            background: 'rgba(16, 185, 129, 0.1)',
                            borderRadius: '12px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#10B981'
                        }}>
                            Add
                        </div>
                        <div>
                            <div style={{ fontWeight: 700, color: 'var(--text-main)' }}>New Job Matched!</div>
                            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Frontend Engineer</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
