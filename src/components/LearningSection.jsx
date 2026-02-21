import React, { useEffect, useState } from 'react';
import { Play, BookOpen, ArrowRight, Star } from 'lucide-react';

const LearningSection = () => {
    const [topic, setTopic] = useState('full-stack-development'); // Default

    useEffect(() => {
        const savedTopic = localStorage.getItem('lastSelectedTopic');
        if (savedTopic) {
            setTopic(savedTopic);
        }
    }, []);

    // Helper to get YouTube thumbnail
    const getThumbnail = (url) => {
        const videoId = url.split('v=')[1];
        return `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`;
    };

    const recommendations = {
        'full-stack-development': [
            { title: 'Full Stack Web Development for Beginners', url: 'https://www.youtube.com/watch?v=nu_pCVPKzTk', channel: 'freeCodeCamp' },
            { title: 'The Complete 2024 Web Development Bootcamp', url: 'https://www.youtube.com/watch?v=Q33KBiDriJY', channel: 'Angela Yu' },
            { title: 'Learn React JS - Full Course for Beginners', url: 'https://www.youtube.com/watch?v=Ke9xe9aJ7go', channel: 'Simplilearn' }
        ],
        'data-science': [
            { title: 'Data Science for Beginners | Full Course', url: 'https://www.youtube.com/watch?v=-ETQ97mXXF0', channel: 'Edureka' },
            { title: 'Python for Data Science - Course for Beginners', url: 'https://www.youtube.com/watch?v=LHBE6Q9XlzI', channel: 'freeCodeCamp' }
        ],
        'default': [
            { title: 'How to Start Coding? (Beginner Guide)', url: 'https://www.youtube.com/watch?v=zOjov-2OZ0E', channel: 'Programming with Mosh' },
            { title: 'Top 5 Programming Languages to Learn', url: 'https://www.youtube.com/watch?v=h33Srr5J9nY', channel: 'Traversy Media' },
            { title: 'Web Development Roadmap 2024', url: 'https://www.youtube.com/watch?v=u72H_zZzkmal', channel: 'The Net Ninja' }
        ]
    };

    const videos = recommendations[topic] || recommendations['default'];
    const displayTitle = topic.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

    return (
        <section id="learning" style={{ padding: '6rem 0', background: 'var(--bg-card)' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <span style={{
                        color: 'var(--primary)',
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        fontSize: '0.875rem'
                    }}>Start Learning</span>
                    <h2 style={{ marginTop: '1rem', fontSize: '2.5rem', color: 'var(--text-main)' }}>
                        Curated for your path: <br />
                        <span style={{ color: 'var(--primary)' }}>{displayTitle}</span>
                    </h2>
                    <p style={{ marginTop: '1rem', maxWidth: '600px', margin: '1rem auto 0', color: 'var(--text-muted)' }}>
                        Based on your interests, we've hand-picked these resources to kickstart your journey.
                    </p>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '2rem'
                }}>
                    {videos.map((video, idx) => (
                        <a
                            key={idx}
                            href={video.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="glass-panel"
                            style={{
                                borderRadius: '20px',
                                overflow: 'hidden',
                                textDecoration: 'none',
                                display: 'block',
                                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                                background: 'var(--bg-body)',
                                border: '1px solid var(--border)'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-8px)';
                                e.currentTarget.style.boxShadow = '0 12px 24px rgba(0,0,0,0.15)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = 'none';
                            }}
                        >
                            <div style={{ position: 'relative', width: '100%', paddingTop: '56.25%' }}>
                                <img
                                    src={getThumbnail(video.url)}
                                    alt={video.title}
                                    style={{
                                        position: 'absolute',
                                        top: 0,
                                        left: 0,
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover'
                                    }}
                                />
                                <div style={{
                                    position: 'absolute',
                                    top: '50%',
                                    left: '50%',
                                    transform: 'translate(-50%, -50%)',
                                    background: 'rgba(0,0,0,0.7)',
                                    borderRadius: '50%',
                                    width: '48px',
                                    height: '48px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'white'
                                }}>
                                    <Play size={20} fill="white" />
                                </div>
                            </div>

                            <div style={{ padding: '1.5rem' }}>
                                <div style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '0.4rem',
                                    fontSize: '0.75rem',
                                    color: 'var(--primary)',
                                    fontWeight: 600,
                                    marginBottom: '0.5rem',
                                    background: 'rgba(79, 70, 229, 0.1)',
                                    padding: '0.25rem 0.75rem',
                                    borderRadius: '12px'
                                }}>
                                    <Star size={12} fill="currentColor" /> Recommended
                                </div>
                                <h3 style={{
                                    fontSize: '1.125rem',
                                    fontWeight: 600,
                                    color: 'var(--text-main)',
                                    marginBottom: '0.5rem',
                                    lineHeight: 1.4,
                                    display: '-webkit-box',
                                    WebkitLineClamp: 2,
                                    WebkitBoxOrient: 'vertical',
                                    overflow: 'hidden'
                                }}>
                                    {video.title}
                                </h3>
                                <div style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    marginTop: '1rem',
                                    color: 'var(--text-muted)',
                                    fontSize: '0.875rem'
                                }}>
                                    <span>{video.channel}</span>
                                    <span style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.25rem',
                                        color: 'var(--text-main)',
                                        fontWeight: 500
                                    }}>
                                        Watch <ArrowRight size={14} />
                                    </span>
                                </div>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default LearningSection;
