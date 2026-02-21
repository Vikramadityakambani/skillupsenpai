import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, GraduationCap, Trophy, Briefcase, Plus, Trash2, ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';

const ResumePage = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        personalInfo: { name: '', age: '', gender: '', email: '', phone: '' },
        education: { qualification: '', year: '', university: '' },
        achievements: [''],
        projects: [{ title: '', description: '', link: '' }]
    });

    const handlePersonalInfo = (e) => {
        setFormData({
            ...formData,
            personalInfo: { ...formData.personalInfo, [e.target.name]: e.target.value }
        });
    };

    const handleEducation = (e) => {
        setFormData({
            ...formData,
            education: { ...formData.education, [e.target.name]: e.target.value }
        });
    };

    const addAchievement = () => {
        setFormData({ ...formData, achievements: [...formData.achievements, ''] });
    };

    const updateAchievement = (index, value) => {
        const newAchievements = [...formData.achievements];
        newAchievements[index] = value;
        setFormData({ ...formData, achievements: newAchievements });
    };

    const addProject = () => {
        setFormData({ ...formData, projects: [...formData.projects, { title: '', description: '', link: '' }] });
    };

    const updateProject = (index, field, value) => {
        const newProjects = [...formData.projects];
        newProjects[index][field] = value;
        setFormData({ ...formData, projects: newProjects });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        navigate('/resume-view', { state: { resumeData: formData } });
    };

    return (
        <>
            <Navbar />
            <div style={{ minHeight: 'calc(100vh - 80px)', padding: '4rem 0', background: 'var(--bg-body)' }}>
                <div className="container" style={{ maxWidth: '800px' }}>
                    <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--text-main)' }}>Resume <span style={{ color: 'var(--primary)' }}>Builder</span></h1>
                        <p style={{ color: 'var(--text-muted)' }}>Fill in your details to generate a professional resume.</p>
                    </div>

                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                        {/* Personal Info */}
                        <div className="glass-panel" style={{ padding: '2rem', borderRadius: '24px' }}>
                            <div className="flex items-center gap-3 mb-6">
                                <User style={{ color: 'var(--primary)' }} />
                                <h3 style={{ margin: 0 }}>Personal Information</h3>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                <div className="input-group">
                                    <label>Full Name</label>
                                    <input type="text" name="name" onChange={handlePersonalInfo} required />
                                </div>
                                <div className="input-group">
                                    <label>Gender</label>
                                    <select name="gender" onChange={handlePersonalInfo} required style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg-card)', color: 'var(--text-main)' }}>
                                        <option value="">Select</option>
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                                <div className="input-group">
                                    <label>Age</label>
                                    <input type="number" name="age" onChange={handlePersonalInfo} required />
                                </div>
                                <div className="input-group">
                                    <label>Phone</label>
                                    <input type="text" name="phone" onChange={handlePersonalInfo} required />
                                </div>
                            </div>
                        </div>

                        {/* Education */}
                        <div className="glass-panel" style={{ padding: '2rem', borderRadius: '24px' }}>
                            <div className="flex items-center gap-3 mb-6">
                                <GraduationCap style={{ color: 'var(--primary)' }} />
                                <h3 style={{ margin: 0 }}>Education</h3>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                <div className="input-group" style={{ gridColumn: 'span 2' }}>
                                    <label>Highest Qualification</label>
                                    <input type="text" name="qualification" onChange={handleEducation} required placeholder="e.g. B.Tech Computer Science" />
                                </div>
                                <div className="input-group">
                                    <label>Completion Year</label>
                                    <input type="number" name="year" onChange={handleEducation} required />
                                </div>
                                <div className="input-group">
                                    <label>University / School</label>
                                    <input type="text" name="university" onChange={handleEducation} required />
                                </div>
                            </div>
                        </div>

                        {/* Achievements */}
                        <div className="glass-panel" style={{ padding: '2rem', borderRadius: '24px' }}>
                            <div className="flex justify-between items-center mb-6">
                                <div className="flex items-center gap-3">
                                    <Trophy style={{ color: 'var(--primary)' }} />
                                    <h3 style={{ margin: 0 }}>Achievements</h3>
                                </div>
                                <button type="button" onClick={addAchievement} style={{ background: 'none', border: 'none', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.25rem', fontWeight: 600 }}>
                                    <Plus size={18} /> Add
                                </button>
                            </div>
                            {formData.achievements.map((ach, idx) => (
                                <input key={idx} type="text" value={ach} onChange={(e) => updateAchievement(idx, e.target.value)} placeholder="Significant achievement..." style={{ marginBottom: '1rem' }} />
                            ))}
                        </div>

                        {/* Projects */}
                        <div className="glass-panel" style={{ padding: '2rem', borderRadius: '24px' }}>
                            <div className="flex justify-between items-center mb-6">
                                <div className="flex items-center gap-3">
                                    <Briefcase style={{ color: 'var(--primary)' }} />
                                    <h3 style={{ margin: 0 }}>Projects</h3>
                                </div>
                                <button type="button" onClick={addProject} style={{ background: 'none', border: 'none', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.25rem', fontWeight: 600 }}>
                                    <Plus size={18} /> Add
                                </button>
                            </div>
                            {formData.projects.map((project, idx) => (
                                <div key={idx} style={{ padding: '1.5rem', background: 'rgba(0,0,0,0.02)', borderRadius: '16px', marginBottom: '1.5rem', border: '1px solid var(--border)' }}>
                                    <div className="input-group mb-3">
                                        <label>Project Title</label>
                                        <input type="text" value={project.title} onChange={(e) => updateProject(idx, 'title', e.target.value)} required />
                                    </div>
                                    <div className="input-group mb-3">
                                        <label>Description</label>
                                        <textarea value={project.description} onChange={(e) => updateProject(idx, 'description', e.target.value)} required rows="3" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg-card)', color: 'var(--text-main)', resize: 'vertical' }} />
                                    </div>
                                    <div className="input-group">
                                        <label>Project Link (Optional)</label>
                                        <input type="text" value={project.link} onChange={(e) => updateProject(idx, 'link', e.target.value)} />
                                    </div>
                                </div>
                            ))}
                        </div>

                        <button
                            type="submit"
                            style={{
                                padding: '1.25rem',
                                background: 'var(--primary)',
                                color: 'white',
                                border: 'none',
                                borderRadius: '16px',
                                fontSize: '1.125rem',
                                fontWeight: 700,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '0.75rem',
                                marginTop: '1rem',
                                cursor: 'pointer',
                                boxShadow: '0 8px 24px rgba(79, 70, 229, 0.3)'
                            }}
                        >
                            Generate Resume <ArrowRight />
                        </button>
                    </form>
                </div>
            </div>

            <style>{`
                .input-group {
                    display: flex;
                    flex-direction: column;
                    gap: 0.5rem;
                }
                .input-group label {
                    font-size: 0.875rem;
                    font-weight: 600;
                    color: var(--text-muted);
                }
                input[type="text"],
                input[type="number"],
                input[type="email"] {
                    width: '100%';
                    padding: 0.75rem;
                    border-radius: 8px;
                    border: 1px solid var(--border);
                    background: var(--bg-card);
                    color: var(--text-main);
                    outline: none;
                }
                input:focus {
                    border-color: var(--primary);
                }
                .mb-3 { margin-bottom: 0.75rem; }
            `}</style>
        </>
    );
};

export default ResumePage;
