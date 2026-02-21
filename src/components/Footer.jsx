import React from 'react';
import { Layout, Twitter, Linkedin, Github } from 'lucide-react';

const Footer = () => {
    return (
        <footer style={{ background: 'var(--bg-card)', padding: '4rem 0', borderTop: '1px solid var(--border)' }}>
            <div className="container">
                <div className="grid" style={{ gridTemplateColumns: '1fr 2fr', gap: '4rem' }}>
                    <div>
                        <div className="flex items-center gap-4 mb-4">
                            <div style={{
                                background: 'var(--primary)',
                                color: 'white',
                                padding: '0.4rem',
                                borderRadius: '8px',
                                display: 'flex'
                            }}>
                                <Layout size={20} />
                            </div>
                            <span style={{ fontWeight: 700, fontSize: '1.25rem', color: 'var(--text-main)' }}>SkillUpSenpai</span>
                        </div>
                        <p style={{ maxWidth: '300px', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                            Empowering students to bridge the skill gap and achieve their career dreams through AI-driven guidance.
                        </p>
                    </div>

                    <div className="grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
                        <div>
                            <h4 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--text-main)' }}>Platform</h4>
                            <ul style={{ listStyle: 'none', fontSize: '0.875rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', color: 'var(--text-muted)' }}>
                                <li>Features</li>
                                <li>How it Works</li>
                                <li>Pricing</li>
                                <li>Testimonials</li>
                            </ul>
                        </div>

                        <div>
                            <h4 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--text-main)' }}>Resources</h4>
                            <ul style={{ listStyle: 'none', fontSize: '0.875rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', color: 'var(--text-muted)' }}>
                                <li>Blog</li>
                                <li>Career Guide</li>
                                <li>Skill Maps</li>
                                <li>Success Stories</li>
                            </ul>
                        </div>

                        <div>
                            <h4 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--text-main)' }}>Connect</h4>
                            <div className="flex gap-4">
                                <Twitter size={20} color="var(--text-muted)" style={{ cursor: 'pointer' }} />
                                <Linkedin size={20} color="var(--text-muted)" style={{ cursor: 'pointer' }} />
                                <Github size={20} color="var(--text-muted)" style={{ cursor: 'pointer' }} />
                            </div>
                        </div>
                    </div>
                </div>

                <div style={{ marginTop: '4rem', paddingTop: '2rem', borderTop: '1px solid var(--border)', textAlign: 'center', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                    © 2026 SkillUpSenpai. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
