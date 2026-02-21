import React, { useState, useEffect, useCallback } from 'react';
import { Mic, MicOff, MessageSquare, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const VoiceAssistant = ({ setTheme, setColorTheme, setTextColorTheme }) => {
    const [isListening, setIsListening] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const [transcript, setTranscript] = useState('');
    const [status, setStatus] = useState('How can I help you?');
    const navigate = useNavigate();

    const suggestedPlans = [
        { name: "full stack development", slug: "full-stack-development" },
        { name: "data science", slug: "data-science" },
        { name: "ai & machine learning", slug: "ai-&-machine-learning" },
        { name: "backend engineering", slug: "backend-engineering" },
        { name: "mobile app dev", slug: "mobile-app-dev" },
        { name: "devops & cloud", slug: "devops-&-cloud" }
    ];

    const handleSpeech = useCallback((text) => {
        const lowerText = text.toLowerCase();

        // 1. Theme Commands
        if (lowerText.includes('dark mode') || lowerText.includes('dark theme')) {
            setTheme('dark');
            setStatus("Switching to Dark Mode...");
            return;
        }
        if (lowerText.includes('light mode') || lowerText.includes('light theme')) {
            setTheme('light');
            setStatus("Switching to Light Mode...");
            return;
        }

        // 2. Color Themes
        if (lowerText.includes('red theme') || lowerText.includes('red color')) {
            setColorTheme('red');
            setStatus("Setting theme color to Red...");
            return;
        }
        if (lowerText.includes('green theme') || lowerText.includes('green color')) {
            setColorTheme('green');
            setStatus("Setting theme color to Green...");
            return;
        }
        if (lowerText.includes('blue text')) {
            setTextColorTheme('blue');
            setStatus("Setting text color to Blue...");
            return;
        }
        if (lowerText.includes('default theme') || lowerText.includes('reset theme')) {
            setTheme('light');
            setColorTheme('default');
            setTextColorTheme('default');
            setStatus("Resetting to default theme...");
            return;
        }

        // 3. Navigation Commands
        const foundPlan = suggestedPlans.find(plan => lowerText.includes(plan.name) || plan.name.split(' ').some(word => lowerText.includes(word) && word.length > 3));

        if (foundPlan) {
            setStatus(`Directing you to ${foundPlan.name}...`);
            setTimeout(() => {
                navigate(`/quiz/${foundPlan.slug}`);
                setIsOpen(false);
            }, 1500);
        } else {
            setStatus("Sorry, I didn't recognize that plan. Try 'Data Science' or 'Backend Engineering'.");
        }
    }, [navigate]);

    useEffect(() => {
        if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
            setStatus("Speech recognition not supported.");
            return;
        }

        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';

        recognition.onstart = () => {
            setIsListening(true);
            setStatus("Listening...");
        };

        recognition.onresult = (event) => {
            const current = event.resultIndex;
            const resultTranscript = event.results[current][0].transcript;
            setTranscript(resultTranscript);
            handleSpeech(resultTranscript);
        };

        recognition.onerror = (event) => {
            console.error("Speech recognition error:", event.error);
            setIsListening(false);
            setStatus("Error: " + event.error);
        };

        recognition.onend = () => {
            setIsListening(false);
        };

        if (isListening) {
            recognition.start();
        }

        return () => recognition.stop();
    }, [isListening, handleSpeech]);

    return (
        <div style={{
            position: 'fixed',
            bottom: '2rem',
            right: '2rem',
            zIndex: 1000,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-end',
            gap: '1rem'
        }}>
            {isOpen && (
                <div className="glass-panel" style={{
                    width: '300px',
                    padding: '1.5rem',
                    borderRadius: '24px',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
                    animation: 'slideUp 0.3s ease-out'
                }}>
                    <div className="flex justify-between items-center mb-4">
                        <div className="flex items-center gap-2">
                            <div style={{
                                width: '8px',
                                height: '8px',
                                borderRadius: '50%',
                                background: isListening ? '#10B981' : '#6B7280',
                                boxShadow: isListening ? '0 0 8px #10B981' : 'none'
                            }}></div>
                            <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>SkillUp Assistant</span>
                        </div>
                        <button onClick={() => setIsOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                            <X size={20} />
                        </button>
                    </div>

                    <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>{status}</p>

                    {transcript && (
                        <div style={{
                            background: 'rgba(255,255,255,0.05)',
                            padding: '0.75rem',
                            borderRadius: '12px',
                            fontSize: '0.9rem',
                            color: 'var(--text-main)',
                            marginBottom: '1.5rem'
                        }}>
                            "{transcript}"
                        </div>
                    )}

                    <button
                        onClick={() => setIsListening(!isListening)}
                        style={{
                            width: '100%',
                            padding: '1rem',
                            borderRadius: '16px',
                            border: 'none',
                            background: isListening ? '#EF4444' : 'var(--primary)',
                            color: 'white',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.75rem',
                            fontWeight: 600,
                            transition: 'all 0.2s',
                            cursor: 'pointer'
                        }}
                    >
                        {isListening ? <MicOff size={20} /> : <Mic size={20} />}
                        {isListening ? 'Stop Listening' : 'Start Voice Search'}
                    </button>

                    <div style={{ marginTop: '1rem', fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                        Say: "Full Stack", "Dark Mode", "Red Theme"
                    </div>
                </div>
            )}

            <button
                onClick={() => {
                    setIsOpen(!isOpen);
                    setIsListening(false);
                }}
                style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '50%',
                    background: 'var(--primary)',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 8px 16px rgba(0,0,0,0.3)',
                    border: 'none',
                    transition: 'transform 0.2s',
                    cursor: 'pointer'
                }}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
            >
                {isOpen ? <X size={28} /> : <MessageSquare size={28} />}
            </button>

            <style>{`
                @keyframes slideUp {
                    from { transform: translateY(20px); opacity: 0; }
                    to { transform: translateY(0); opacity: 1; }
                }
            `}</style>
        </div>
    );
};

export default VoiceAssistant;
