import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
    PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis,
    Tooltip, Legend, ResponsiveContainer, LineChart,
    Line, CartesianGrid
} from 'recharts';
import Navbar from '../components/Navbar';
import RoadmapView from '../components/RoadmapView';
import { ArrowLeft, Share2, Download, Map as MapIcon, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getUserProfile, getRoadmap } from '../api/userApi';

const AnalysisPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { currentUser } = useAuth();

    // Fallback if accessed directly
    const { score: currentScore, total: currentTotal, topic: currentTopic } = location.state || { score: 0, total: 0, topic: localStorage.getItem('lastSelectedTopic') || 'Full Stack Development' };

    const [loading, setLoading] = React.useState(true);
    const [userProfile, setUserProfile] = React.useState(null);
    const [roadmapStepsCount, setRoadmapStepsCount] = React.useState(0);
    const [showAI, setShowAI] = React.useState(false);
    const [showRoadmap, setShowRoadmap] = React.useState(false);

    React.useEffect(() => {
        const fetchData = async () => {
            if (currentUser) {
                setLoading(true);
                const profile = await getUserProfile(currentUser.uid);
                setUserProfile(profile);

                // Fetch roadmap to get total steps count for progress calculation
                const roadmap = await getRoadmap(currentTopic.toLowerCase().replace(/\s+/g, '-'));
                if (roadmap) {
                    setRoadmapStepsCount(roadmap.steps.length);
                }
                setLoading(false);
            }
        };
        fetchData();
    }, [currentUser, currentTopic]);

    const COLORS = ['#10B981', '#EF4444'];
    const INDUSTRY_COLORS = ['#10B981', '#EF4444'];

    // --- Dynamic Data Calculation ---

    // 1. Accuracy Breakdown (Latest Quiz)
    const pieData = [
        { name: 'Correct', value: currentScore || 0 },
        { name: 'Incorrect', value: (currentTotal - currentScore) || 0 },
    ];

    // 2. Performance Trend (Quiz History)
    const lineData = userProfile?.quizHistory?.slice(-5).map((q, idx) => ({
        name: `Quiz ${idx + 1}`,
        score: Math.round((q.score / q.total) * 100),
        market: 65 + (idx * 5) // Slightly increasing mock market trend
    })) || [
            { name: 'Latest', score: Math.round((currentScore / currentTotal) * 100), market: 75 }
        ];

    // 3. Topic Strength (Mocked for now, but could be derived from history)
    const barData = [
        { name: 'Frontend', score: 85, industry: 90 },
        { name: 'Backend', score: 60, industry: 85 },
        { name: 'Database', score: 90, industry: 80 },
        { name: 'Logic', score: currentScore ? Math.round((currentScore / currentTotal) * 100) : 75, industry: 95 },
    ];

    // 4. Curriculum Progress (Roadmap Completion)
    const completedSteps = userProfile?.completedRoadmapSteps?.filter(s => s.topic === currentTopic.toLowerCase().replace(/\s+/g, '-')) || [];
    const roadmapProgressData = [
        { name: 'Completed', value: completedSteps.length },
        { name: 'Remaining', value: Math.max(0, roadmapStepsCount - completedSteps.length) || 1 },
    ];

    // 5. Overall Stats
    const totalQuizzes = userProfile?.quizHistory?.length || 0;
    const avgScore = totalQuizzes > 0
        ? Math.round(userProfile.quizHistory.reduce((acc, q) => acc + (q.score / q.total), 0) / totalQuizzes * 100)
        : Math.round((currentScore / currentTotal) * 100) || 0;

    if (loading && currentUser) {
        return (
            <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-body)' }}>
                <Loader2 size={48} className="animate-spin" style={{ color: 'var(--primary)', marginBottom: '1rem' }} />
                <p style={{ color: 'var(--text-muted)' }}>Analyzing your performance...</p>
            </div>
        );
    }

    return (
        <>
            <Navbar />
            <div style={{ minHeight: 'calc(100vh - 80px)', padding: '2rem 0', background: 'var(--bg-body)' }}>
                <div className="container">
                    {/* Header */}
                    <div className="flex justify-between items-center mb-8">
                        <div>
                            <button
                                onClick={() => navigate('/dashboard')}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    color: 'var(--text-muted)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    cursor: 'pointer',
                                    marginBottom: '1rem',
                                    fontSize: '1rem'
                                }}
                            >
                                <ArrowLeft size={20} /> Back to Dashboard
                            </button>
                            <h1 style={{ fontSize: '2rem', color: 'var(--text-main)', fontWeight: 700 }}>
                                Performance Analysis: <span style={{ color: 'var(--primary)' }}>{currentTopic}</span>
                            </h1>
                        </div>
                        <div className="flex gap-4">
                            <button
                                onClick={() => setShowAI(!showAI)}
                                className="glass-panel"
                                style={{
                                    padding: '0.75rem 1.5rem',
                                    borderRadius: '12px',
                                    cursor: 'pointer',
                                    color: 'white',
                                    background: 'var(--primary)',
                                    fontWeight: 600,
                                    border: 'none',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem'
                                }}>
                                {showAI ? 'Hide Analysis' : 'AI Market Analysis'}
                            </button>
                            <button className="glass-panel" style={{ padding: '0.75rem', borderRadius: '12px', cursor: 'pointer', color: 'var(--text-main)' }}>
                                <Share2 size={20} />
                            </button>
                            <button className="glass-panel" style={{ padding: '0.75rem', borderRadius: '12px', cursor: 'pointer', color: 'var(--text-main)' }}>
                                <Download size={20} />
                            </button>
                        </div>
                    </div>

                    {/* Key Metrics Row */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                        <div className="glass-panel" style={{ padding: '1.5rem', borderRadius: '16px', textAlign: 'center' }}>
                            <h4 style={{ color: 'var(--text-muted)', fontSize: '0.875rem', textTransform: 'uppercase' }}>Current Score</h4>
                            <p style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--primary)', lineHeight: 1 }}>{currentScore}/{currentTotal}</p>
                        </div>
                        <div className="glass-panel" style={{ padding: '1.5rem', borderRadius: '16px', textAlign: 'center' }}>
                            <h4 style={{ color: 'var(--text-muted)', fontSize: '0.875rem', textTransform: 'uppercase' }}>Avg Accuracy</h4>
                            <p style={{ fontSize: '2.5rem', fontWeight: 800, color: '#10B981', lineHeight: 1 }}>{avgScore}%</p>
                        </div>
                        <div className="glass-panel" style={{ padding: '1.5rem', borderRadius: '16px', textAlign: 'center' }}>
                            <h4 style={{ color: 'var(--text-muted)', fontSize: '0.875rem', textTransform: 'uppercase' }}>Quizzes Taken</h4>
                            <p style={{ fontSize: '2.5rem', fontWeight: 800, color: '#8B5CF6', lineHeight: 1 }}>{totalQuizzes}</p>
                        </div>
                    </div>

                    {/* Main Content Grid */}
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: showAI ? '1fr 1fr' : '1fr',
                        gap: '2rem',
                        transition: 'all 0.3s ease'
                    }}>

                        {/* User Analysis Column */}
                        <div>
                            <h2 style={{ fontSize: '1.75rem', color: 'var(--text-main)', marginBottom: '2rem', fontWeight: 700 }}>
                                Your <span style={{ color: 'var(--primary)' }}>Performance</span>
                            </h2>
                            <div style={{ display: 'grid', gridTemplateColumns: showAI ? '1fr' : 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
                                {/* Pie Chart: Roadmap Progress */}
                                <div className="glass-panel" style={{ padding: '2rem', borderRadius: '24px' }}>
                                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: 'var(--text-main)', fontWeight: 600 }}>Curriculum Progress</h3>
                                    <div style={{ height: '300px', width: '100%' }}>
                                        <ResponsiveContainer>
                                            <PieChart>
                                                <Pie
                                                    data={roadmapProgressData}
                                                    cx="50%"
                                                    cy="50%"
                                                    innerRadius={60}
                                                    outerRadius={80}
                                                    paddingAngle={5}
                                                    dataKey="value"
                                                >
                                                    <Cell fill="var(--primary)" />
                                                    <Cell fill="rgba(255,255,255,0.05)" />
                                                </Pie>
                                                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                                                <Legend verticalAlign="bottom" height={36} />
                                            </PieChart>
                                        </ResponsiveContainer>
                                        <div style={{ textAlign: 'center', marginTop: '-180px', pointerEvents: 'none' }}>
                                            <p style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-main)' }}>
                                                {roadmapStepsCount > 0 ? Math.round((completedSteps.length / roadmapStepsCount) * 100) : 0}%
                                            </p>
                                        </div>
                                    </div>
                                    <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '160px', fontSize: '0.875rem' }}>
                                        {completedSteps.length} of {roadmapStepsCount} steps completed
                                    </p>
                                </div>

                                {/* Bar Chart: Topic Strength */}
                                <div className="glass-panel" style={{ padding: '2rem', borderRadius: '24px' }}>
                                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: 'var(--text-main)', fontWeight: 600 }}>Topic Strength</h3>
                                    <div style={{ height: '300px', width: '100%' }}>
                                        <ResponsiveContainer>
                                            <BarChart data={barData}>
                                                <XAxis dataKey="name" stroke="var(--text-muted)" axisLine={false} tickLine={false} />
                                                <YAxis stroke="var(--text-muted)" axisLine={false} tickLine={false} />
                                                <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                                                <Bar dataKey="score" fill="var(--primary)" radius={[10, 10, 0, 0]} barSize={40} />
                                            </BarChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>

                                {/* Line Chart: Progress */}
                                <div className="glass-panel" style={{ padding: '2rem', borderRadius: '24px', gridColumn: showAI ? 'auto' : '1 / -1' }}>
                                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: 'var(--text-main)', fontWeight: 600 }}>Performance Trend</h3>
                                    <div style={{ height: '300px', width: '100%' }}>
                                        <ResponsiveContainer>
                                            <LineChart data={lineData}>
                                                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                                                <XAxis dataKey="name" stroke="var(--text-muted)" axisLine={false} tickLine={false} dy={10} />
                                                <YAxis stroke="var(--text-muted)" axisLine={false} tickLine={false} />
                                                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                                                <Line type="monotone" dataKey="score" stroke="#8B5CF6" strokeWidth={3} dot={{ r: 6, fill: '#8B5CF6' }} activeDot={{ r: 8 }} />
                                            </LineChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* AI Market Analysis Column */}
                        {showAI && (
                            <div>
                                <h2 style={{ fontSize: '1.75rem', color: 'var(--text-main)', marginBottom: '2rem', fontWeight: 700 }}>
                                    Real Time Industrial <span style={{ color: '#F59E0B' }}>Requirements</span>
                                </h2>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
                                    {/* Comparison Pie */}
                                    <div className="glass-panel" style={{ padding: '2rem', borderRadius: '24px' }}>
                                        <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: 'var(--text-main)', fontWeight: 600 }}>Market Accuracy Standard</h3>
                                        <div style={{ height: '300px', width: '100%', display: 'flex' }}>
                                            <div style={{ flex: 1, textAlign: 'center' }}>
                                                <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>You</span>
                                                <ResponsiveContainer>
                                                    <PieChart>
                                                        <Pie data={pieData} cx="50%" cy="50%" innerRadius={40} outerRadius={60} fill="#8884d8" dataKey="value">
                                                            {pieData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                                                        </Pie>
                                                        <Tooltip />
                                                    </PieChart>
                                                </ResponsiveContainer>
                                            </div>
                                            <div style={{ flex: 1, textAlign: 'center' }}>
                                                <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Industry Avg</span>
                                                <ResponsiveContainer>
                                                    <PieChart>
                                                        <Pie data={[{ name: 'Accuracy', value: 85 }, { name: 'Gap', value: 15 }]} cx="50%" cy="50%" innerRadius={40} outerRadius={60} fill="#8884d8" dataKey="value">
                                                            <Cell fill="#10B981" />
                                                            <Cell fill="#EF4444" />
                                                        </Pie>
                                                        <Tooltip />
                                                    </PieChart>
                                                </ResponsiveContainer>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Comparison Bar */}
                                    <div className="glass-panel" style={{ padding: '2rem', borderRadius: '24px' }}>
                                        <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: 'var(--text-main)', fontWeight: 600 }}>Skill Gap Analysis</h3>
                                        <div style={{ height: '300px', width: '100%' }}>
                                            <ResponsiveContainer>
                                                <BarChart data={barData}>
                                                    <XAxis dataKey="name" stroke="var(--text-muted)" />
                                                    <YAxis stroke="var(--text-muted)" />
                                                    <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '12px', border: 'none' }} />
                                                    <Legend />
                                                    <Bar name="You" dataKey="score" fill="var(--primary)" radius={[4, 4, 0, 0]} />
                                                    <Bar name="Industry" dataKey="industry" fill="#F59E0B" radius={[4, 4, 0, 0]} />
                                                </BarChart>
                                            </ResponsiveContainer>
                                        </div>
                                    </div>

                                    {/* Comparison Line */}
                                    <div className="glass-panel" style={{ padding: '2rem', borderRadius: '24px' }}>
                                        <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: 'var(--text-main)', fontWeight: 600 }}>Growth Trajectory vs Market</h3>
                                        <div style={{ height: '300px', width: '100%' }}>
                                            <ResponsiveContainer>
                                                <LineChart data={lineData}>
                                                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                                                    <XAxis dataKey="name" stroke="var(--text-muted)" />
                                                    <YAxis stroke="var(--text-muted)" />
                                                    <Tooltip contentStyle={{ borderRadius: '12px', border: 'none' }} />
                                                    <Legend />
                                                    <Line name="You" type="monotone" dataKey="score" stroke="#8B5CF6" strokeWidth={3} dot={{ r: 6 }} />
                                                    <Line name="Market Trend" type="monotone" dataKey="market" stroke="#F59E0B" strokeWidth={3} strokeDasharray="5 5" dot={{ r: 6 }} />
                                                </LineChart>
                                            </ResponsiveContainer>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Roadmap Section */}
                    {showRoadmap && <RoadmapView topic={currentTopic.toLowerCase().replace(/\s+/g, '-')} />}

                    {/* Bottom Action Bar */}
                    <div style={{ marginTop: '4rem', display: 'flex', justifyContent: 'center' }}>
                        <button
                            onClick={() => setShowRoadmap(!showRoadmap)}
                            style={{
                                background: 'var(--text-main)',
                                color: 'var(--bg-body)',
                                border: 'none',
                                padding: '1rem 3rem',
                                borderRadius: '16px',
                                fontSize: '1.25rem',
                                fontWeight: 700,
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.75rem',
                                boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
                                transition: 'transform 0.2s ease'
                            }}
                            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
                            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                        >
                            <MapIcon size={24} />
                            {showRoadmap ? 'Hide Roadmap' : 'View Full Roadmap'}
                        </button>
                    </div>

                </div>
            </div>
        </>
    );
};

export default AnalysisPage;
