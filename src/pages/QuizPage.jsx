import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, AlertCircle, RefreshCcw, Loader2 } from 'lucide-react';
import { getQuestions, saveQuizResult } from '../api/userApi';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';

const QuizPage = () => {
    const { topicId } = useParams();
    const navigate = useNavigate();
    const { currentUser } = useAuth();

    const [questions, setQuestions] = useState([]);
    const [loading, setLoading] = useState(true);

    React.useEffect(() => {
        const fetchQuestions = async () => {
            setLoading(true);
            const data = await getQuestions(topicId);
            setQuestions(data);
            setLoading(false);
        };

        if (topicId) {
            localStorage.setItem('lastSelectedTopic', topicId);
            fetchQuestions();
        }
    }, [topicId]);

    const [currentQ, setCurrentQ] = useState(0);
    const [score, setScore] = useState(0);
    const [showResult, setShowResult] = useState(false);
    const [selectedOption, setSelectedOption] = useState(null);

    const handleOptionClick = (idx) => {
        setSelectedOption(idx);

        // Delay to show selection before moving to next
        setTimeout(async () => {
            if (idx === questions[currentQ].correctAnswer) {
                setScore((prev) => prev + 1);
            }

            const nextQ = currentQ + 1;
            if (nextQ < questions.length) {
                setCurrentQ(nextQ);
                setSelectedOption(null);
            } else {
                setShowResult(true);
                // Save results to backend
                if (currentUser) {
                    await saveQuizResult(currentUser.uid, {
                        topic: topicId,
                        score: score + (idx === questions[currentQ].correctAnswer ? 1 : 0),
                        total: questions.length
                    });
                }
            }
        }, 500);
    };

    const restartQuiz = () => {
        setCurrentQ(0);
        setScore(0);
        setShowResult(false);
        setSelectedOption(null);
    };

    if (loading) {
        return (
            <>
                <Navbar />
                <div style={{ minHeight: 'calc(100vh - 80px)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-body)', color: 'var(--text-main)' }}>
                    <Loader2 size={48} className="animate-spin" style={{ color: 'var(--primary)', marginBottom: '1rem' }} />
                    <p>Loading your skill assessment...</p>
                </div>
            </>
        );
    }

    if (questions.length === 0) {
        return (
            <>
                <Navbar />
                <div style={{ minHeight: 'calc(100vh - 80px)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-body)', color: 'var(--text-main)' }}>
                    <AlertCircle size={48} style={{ color: '#EF4444', marginBottom: '1rem' }} />
                    <h2 style={{ marginBottom: '1rem' }}>No Questions Found</h2>
                    <p style={{ marginBottom: '2rem' }}>We couldn't find any questions for "{topicId}".</p>
                    <button onClick={() => navigate('/dashboard')} className="glass-panel" style={{ padding: '0.75rem 1.5rem', borderRadius: '12px' }}>Back to Dashboard</button>
                </div>
            </>
        );
    }

    if (showResult) {
        const percentage = (score / questions.length) * 100;
        return (
            <>
                <Navbar />
                <div style={{ minHeight: 'calc(100vh - 80px)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-body)' }}>
                    <div className="glass-panel" style={{ padding: '3rem', borderRadius: '24px', textAlign: 'center', maxWidth: '500px', width: '90%' }}>
                        <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}>
                            {percentage >= 70 ? <CheckCircle size={64} color="#10B981" /> : <AlertCircle size={64} color="#F59E0B" />}
                        </div>
                        <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: 'var(--text-main)' }}>Quiz Completed!</h2>
                        <p style={{ fontSize: '1.25rem', marginBottom: '2rem', color: 'var(--text-muted)' }}>
                            You scored <span style={{ color: 'var(--primary)', fontWeight: 700 }}>{score}</span> out of {questions.length}
                        </p>

                        <div className="flex gap-4 justify-center flex-wrap">
                            <button
                                onClick={() => navigate('/analysis', { state: { score, total: questions.length, topic: topicId } })}
                                style={{
                                    padding: '0.75rem 1.5rem',
                                    borderRadius: '12px',
                                    border: 'none',
                                    background: 'var(--primary)',
                                    color: 'white',
                                    cursor: 'pointer',
                                    fontWeight: 600,
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem'
                                }}
                            >
                                View Detailed Analysis
                            </button>
                            <button
                                onClick={restartQuiz}
                                style={{
                                    padding: '0.75rem 1.5rem',
                                    borderRadius: '12px',
                                    border: '1px solid var(--border)',
                                    background: 'var(--bg-body)',
                                    color: 'var(--text-main)',
                                    cursor: 'pointer',
                                    fontWeight: 600,
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem'
                                }}
                            >
                                <RefreshCcw size={18} /> Retry
                            </button>
                        </div>
                    </div>
                </div>
            </>
        );
    }

    const question = questions[currentQ];

    return (
        <>
            <Navbar />
            <div style={{ minHeight: 'calc(100vh - 80px)', padding: '2rem 0', background: 'var(--bg-body)' }}>
                <div className="container" style={{ maxWidth: '800px' }}>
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
                            marginBottom: '2rem',
                            fontSize: '1rem'
                        }}
                    >
                        <ArrowLeft size={20} /> Back
                    </button>

                    <div style={{ marginBottom: '2rem' }}>
                        <h2 style={{ fontSize: '1.5rem', color: 'var(--text-main)', marginBottom: '0.5rem', textTransform: 'capitalize' }}>{topicId.replace(/-/g, ' ')} Assessment</h2>
                        <div style={{ height: '8px', width: '100%', background: 'var(--border)', borderRadius: '4px', overflow: 'hidden' }}>
                            <div style={{
                                height: '100%',
                                width: `${((currentQ + 1) / questions.length) * 100}%`,
                                background: 'var(--primary)',
                                transition: 'width 0.3s ease'
                            }} />
                        </div>
                        <p style={{ textAlign: 'right', marginTop: '0.5rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                            Question {currentQ + 1} of {questions.length}
                        </p>
                    </div>

                    <div className="glass-panel" style={{ padding: '2rem', borderRadius: '24px' }}>
                        <h3 style={{ fontSize: '1.25rem', marginBottom: '2rem', lineHeight: 1.5, color: 'var(--text-main)' }}>
                            {question.question}
                        </h3>

                        <div className="flex flex-col gap-3">
                            {question.options.map((opt, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => handleOptionClick(idx)}
                                    disabled={selectedOption !== null}
                                    style={{
                                        padding: '1rem',
                                        borderRadius: '12px',
                                        border: selectedOption === idx ? '2px solid var(--primary)' : '1px solid var(--border)',
                                        background: selectedOption === idx ? 'rgba(79, 70, 229, 0.1)' : 'var(--bg-card)',
                                        color: 'var(--text-main)',
                                        textAlign: 'left',
                                        cursor: 'pointer',
                                        fontSize: '1rem',
                                        transition: 'all 0.2s',
                                        position: 'relative'
                                    }}
                                >
                                    {opt}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default QuizPage;
