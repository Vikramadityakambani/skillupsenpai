import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Printer, ArrowLeft, Download, Mail, Phone, Globe, ExternalLink } from 'lucide-react';

const ResumeView = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { resumeData } = location.state || { resumeData: null };

    if (!resumeData) {
        return (
            <div style={{ textAlign: 'center', padding: '10rem 0' }}>
                <h2>No data found!</h2>
                <button onClick={() => navigate('/resume')}>Go Back</button>
            </div>
        );
    }

    const handlePrint = () => {
        window.print();
    };

    return (
        <div style={{ background: '#f0f0f0', minHeight: '100vh', padding: '2rem 0' }}>
            {/* Toolbar - Hidden in print */}
            <div className="no-print" style={{
                maxWidth: '800px',
                margin: '0 auto 2rem auto',
                display: 'flex',
                justifyContent: 'space-between',
                padding: '1rem',
                background: 'white',
                borderRadius: '12px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
            }}>
                <button onClick={() => navigate('/resume')} className="toolbar-btn">
                    <ArrowLeft size={18} /> Edit Info
                </button>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button onClick={handlePrint} className="toolbar-btn primary">
                        <Printer size={18} /> Print PDF
                    </button>
                </div>
            </div>

            {/* Resume Sheet */}
            <div id="resume-sheet" style={{
                maxWidth: '800px',
                margin: '0 auto',
                background: 'white',
                padding: '3rem',
                minHeight: '29.7cm', // A4 height
                boxShadow: '0 4px 24px rgba(0,0,0,0.1)',
                color: '#333',
                fontFamily: '"Inter", sans-serif'
            }}>
                {/* Header */}
                <header style={{ borderBottom: '2px solid #333', paddingBottom: '2rem', marginBottom: '2rem' }}>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '0.5rem' }}>
                        {resumeData.personalInfo.name}
                    </h1>
                    <div style={{ display: 'flex', gap: '1.5rem', color: '#666', fontSize: '0.9rem' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Mail size={14} /> {resumeData.personalInfo.email || 'user@example.com'}</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Phone size={14} /> {resumeData.personalInfo.phone}</span>
                        <span>{resumeData.personalInfo.gender}, {resumeData.personalInfo.age} yrs</span>
                    </div>
                </header>

                {/* Section: Education */}
                <section style={{ marginBottom: '2.5rem' }}>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 700, borderBottom: '1px solid #ddd', paddingBottom: '0.5rem', marginBottom: '1rem', color: '#000' }}>EDUCATION</h2>
                    <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
                            <span>{resumeData.education.qualification}</span>
                            <span>{resumeData.education.year}</span>
                        </div>
                        <div style={{ color: '#666' }}>{resumeData.education.university}</div>
                    </div>
                </section>

                {/* Section: Projects */}
                <section style={{ marginBottom: '2.5rem' }}>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 700, borderBottom: '1px solid #ddd', paddingBottom: '0.5rem', marginBottom: '1rem', color: '#000' }}>PROJECTS</h2>
                    {resumeData.projects.map((proj, idx) => (
                        <div key={idx} style={{ marginBottom: '1.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, marginBottom: '0.25rem' }}>
                                <span>{proj.title}</span>
                                {proj.link && <a href={proj.link} style={{ color: '#0056b3', display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.8rem' }}>
                                    Link <ExternalLink size={12} />
                                </a>}
                            </div>
                            <p style={{ margin: 0, fontSize: '0.95rem', lineHeight: 1.5 }}>{proj.description}</p>
                        </div>
                    ))}
                </section>

                {/* Section: Achievements */}
                <section>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 700, borderBottom: '1px solid #ddd', paddingBottom: '0.5rem', marginBottom: '1rem', color: '#000' }}>ACHIEVEMENTS</h2>
                    <ul style={{ paddingLeft: '1.25rem' }}>
                        {resumeData.achievements.map((ach, idx) => (
                            <li key={idx} style={{ marginBottom: '0.5rem', fontSize: '0.95rem' }}>{ach}</li>
                        ))}
                    </ul>
                </section>
            </div>

            <style>{`
                @media print {
                    .no-print { display: none !important; }
                    body { background: white !important; padding: 0 !important; }
                    #resume-sheet { 
                        box-shadow: none !important; 
                        padding: 0 !important; 
                        margin: 0 !important; 
                        width: 100% !important;
                        max-width: none !important;
                    }
                }
                .toolbar-btn {
                    padding: 0.6rem 1.2rem;
                    border-radius: 8px;
                    border: 1px solid #ddd;
                    background: white;
                    font-weight: 600;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    cursor: pointer;
                    transition: all 0.2s;
                }
                .toolbar-btn:hover { background: #f8f8f8; }
                .toolbar-btn.primary {
                    background: #4F46E5;
                    color: white;
                    border: none;
                }
                .toolbar-btn.primary:hover { background: #4338CA; }
            `}</style>
        </div>
    );
};

export default ResumeView;
