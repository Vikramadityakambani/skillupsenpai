import React from 'react';
import { CheckCircle, Circle, PlayCircle, ExternalLink, Loader2 } from 'lucide-react';
import { getRoadmap, toggleStepCompletion, getUserProfile } from '../api/userApi';
import { useAuth } from '../context/AuthContext';

const RoadmapView = ({ topic }) => {
    const { currentUser } = useAuth();
    const [roadmap, setRoadmap] = React.useState(null);
    const [completedSteps, setCompletedSteps] = React.useState([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            const roadmapData = await getRoadmap(topic);
            setRoadmap(roadmapData);

            if (currentUser) {
                const profile = await getUserProfile(currentUser.uid);
                if (profile && profile.completedRoadmapSteps) {
                    setCompletedSteps(
                        profile.completedRoadmapSteps
                            .filter(s => s.topic === topic)
                            .map(s => s.stepTitle)
                    );
                }
            }
            setLoading(false);
        };
        fetchData();
    }, [topic, currentUser]);

    const handleToggleStep = async (stepTitle) => {
        if (!currentUser) return;

        // Optimistic update
        setCompletedSteps(prev =>
            prev.includes(stepTitle)
                ? prev.filter(t => t !== stepTitle)
                : [...prev, stepTitle]
        );

        await toggleStepCompletion(currentUser.uid, topic, stepTitle);
    };

    // Helper to get YouTube thumbnail
    const getThumbnail = (url) => {
        const videoId = url.split('v=')[1];
        return `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`;
    };

    if (loading) {
        return (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '4rem 0' }}>
                <Loader2 size={40} className="animate-spin" style={{ color: 'var(--primary)', marginBottom: '1rem' }} />
                <p style={{ color: 'var(--text-muted)' }}>Loading roadmap...</p>
            </div>
        );
    }

    if (!roadmap) {
        return (
            <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-muted)' }}>
                No roadmap found for "{topic}".
            </div>
        );
    }

    return (
        <div style={{ marginTop: '4rem', padding: '2rem 0', borderTop: '1px solid var(--border)' }}>
            <h2 style={{ fontSize: '1.75rem', color: 'var(--text-main)', marginBottom: '3rem', fontWeight: 700, textAlign: 'center' }}>
                <span style={{ color: 'var(--primary)' }}>{roadmap.title}</span> Roadmap
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
                {/* Vertical Line */}
                <div style={{
                    position: 'absolute',
                    top: 0,
                    bottom: 0,
                    left: '50%',
                    width: '4px',
                    background: 'var(--border)',
                    transform: 'translateX(-50%)',
                    zIndex: 0
                }}></div>

                {roadmap.steps.map((step, index) => {
                    const isCompleted = completedSteps.includes(step.title);
                    return (
                        <div key={index} style={{
                            display: 'flex',
                            alignItems: 'flex-start', // Changed to flex-start for better alignment with larger content
                            width: '100%',
                            marginBottom: '4rem',
                            position: 'relative',
                            zIndex: 1,
                            flexDirection: index % 2 === 0 ? 'row' : 'row-reverse'
                        }}>
                            {/* Content Box */}
                            <div style={{
                                width: '45%',
                                padding: '1.5rem',
                                background: 'rgba(255, 255, 255, 0.05)',
                                backdropFilter: 'blur(10px)',
                                border: '1px solid var(--border)',
                                borderRadius: '24px',
                                textAlign: index % 2 === 0 ? 'right' : 'left',
                                boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: index % 2 === 0 ? 'flex-end' : 'flex-start'
                            }}>
                                <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.5rem' }}>{step.title}</h3>
                                <p style={{ color: 'var(--text-muted)', fontSize: '1rem', marginBottom: '1.5rem', lineHeight: 1.6 }}>{step.description}</p>

                                {/* Resources Section */}
                                {step.resources && step.resources.length > 0 && (
                                    <div style={{
                                        width: '100%',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '1rem',
                                        alignItems: index % 2 === 0 ? 'flex-end' : 'flex-start'
                                    }}>
                                        <h4 style={{
                                            fontSize: '0.875rem',
                                            textTransform: 'uppercase',
                                            color: 'var(--primary)',
                                            letterSpacing: '1px',
                                            fontWeight: 600,
                                            marginBottom: '0.5rem'
                                        }}>
                                            Recommended Tutorials
                                        </h4>
                                        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: index % 2 === 0 ? 'flex-end' : 'flex-start' }}>
                                            {step.resources.map((resource, resIndex) => (
                                                <a
                                                    key={resIndex}
                                                    href={resource.url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="resource-card"
                                                    style={{
                                                        display: 'block',
                                                        textDecoration: 'none',
                                                        width: '200px',
                                                        background: 'var(--bg-card)',
                                                        borderRadius: '12px',
                                                        overflow: 'hidden',
                                                        border: '1px solid var(--border)',
                                                        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                                                    }}
                                                    onMouseEnter={e => {
                                                        e.currentTarget.style.transform = 'translateY(-4px)';
                                                        e.currentTarget.style.boxShadow = '0 10px 20px rgba(0,0,0,0.2)';
                                                    }}
                                                    onMouseLeave={e => {
                                                        e.currentTarget.style.transform = 'translateY(0)';
                                                        e.currentTarget.style.boxShadow = 'none';
                                                    }}
                                                >
                                                    <div style={{ position: 'relative', height: '110px', width: '100%' }}>
                                                        <img
                                                            src={getThumbnail(resource.url)}
                                                            alt={resource.title}
                                                            style={{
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
                                                            background: 'rgba(0,0,0,0.6)',
                                                            borderRadius: '50%',
                                                            padding: '0.5rem',
                                                            color: 'white'
                                                        }}>
                                                            <PlayCircle size={24} fill="white" stroke="none" />
                                                        </div>
                                                    </div>
                                                    <div style={{ padding: '0.75rem' }}>
                                                        <p style={{
                                                            fontSize: '0.85rem',
                                                            color: 'var(--text-main)',
                                                            fontWeight: 500,
                                                            display: '-webkit-box',
                                                            WebkitLineClamp: 2,
                                                            WebkitBoxOrient: 'vertical',
                                                            overflow: 'hidden',
                                                            textOverflow: 'ellipsis',
                                                            lineHeight: 1.4,
                                                            textAlign: 'left'
                                                        }}>
                                                            {resource.title}
                                                        </p>
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', marginTop: '0.5rem', color: 'var(--primary)', fontSize: '0.75rem', fontWeight: 600 }}>
                                                            Watch Now <ExternalLink size={12} />
                                                        </div>
                                                    </div>
                                                </a>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Center Node */}
                            <div style={{
                                width: '10%',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'flex-start', // Align node to top
                                paddingTop: '2rem' // Add top padding to align with box
                            }}>
                                <button
                                    onClick={() => handleToggleStep(step.title)}
                                    disabled={!currentUser}
                                    style={{
                                        width: '3.5rem',
                                        height: '3.5rem',
                                        borderRadius: '50%',
                                        background: isCompleted ? 'var(--primary)' : 'var(--bg-body)',
                                        border: `4px solid ${isCompleted ? 'var(--primary)' : 'var(--text-muted)'}`,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: isCompleted ? 'white' : 'var(--text-muted)',
                                        boxShadow: '0 0 0 4px var(--bg-body)',
                                        zIndex: 10,
                                        cursor: currentUser ? 'pointer' : 'not-allowed',
                                        transition: 'all 0.2s ease',
                                        padding: 0
                                    }}
                                >
                                    {isCompleted ? <CheckCircle size={24} /> : <Circle size={24} />}
                                </button>
                            </div>

                            {/* Empty Space for alignment */}
                        </div>
                    );
                })}

                {/* Final Goal */}
                <div style={{
                    background: '#F59E0B',
                    color: 'white',
                    padding: '0.75rem 2rem',
                    borderRadius: '50px',
                    fontWeight: 700,
                    zIndex: 2,
                    boxShadow: '0 4px 15px rgba(245, 158, 11, 0.4)',
                    marginTop: '-2rem' // Pull up slightly
                }}>
                    {roadmap.finalGoal}
                </div>
            </div>
        </div>
    );
};

export default RoadmapView;
