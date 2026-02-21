import React from 'react';
import { Layout } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import ThemeMenu from './ThemeMenu';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { currentUser, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/login');
        } catch (error) {
            console.error("Failed to log out", error);
        }
    };

    return (
        <nav style={{
            padding: '1.5rem 0',
            position: 'sticky',
            top: 0,
            backgroundColor: 'var(--bg-body)',
            backdropFilter: 'blur(10px)',
            zIndex: 100,
            borderBottom: '1px solid var(--border)'
        }}>
            <div className="container flex justify-between items-center">
                <Link to="/" className="flex items-center gap-4" style={{ textDecoration: 'none' }}>
                    <div style={{
                        background: 'var(--primary)',
                        color: 'white',
                        padding: '0.5rem',
                        borderRadius: '12px',
                        display: 'flex'
                    }}>
                        <Layout size={24} />
                    </div>
                    <span style={{ fontWeight: 700, fontSize: '1.25rem', letterSpacing: '-0.02em', color: 'var(--text-main)' }}>SkillUpSenpai</span>
                </Link>

                <div className="flex gap-8 items-center" style={{ fontWeight: 500 }}>
                    <ThemeMenu />
                    <Link to="/resume" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Resume</Link>
                    <a href="#features" style={{ color: 'var(--text-muted)' }}>Features</a>
                    <a href="#learning" style={{ color: 'var(--text-muted)' }}>Start Learning</a>

                    {currentUser ? (
                        <div className="flex items-center gap-4">
                            <span style={{ color: 'var(--text-main)', fontSize: '0.9rem' }}>{currentUser.email}</span>
                            <button
                                onClick={handleLogout}
                                style={{
                                    backgroundColor: 'var(--bg-card)',
                                    color: 'var(--text-main)',
                                    padding: '0.5rem 1rem',
                                    borderRadius: '99px',
                                    border: '1px solid var(--border)',
                                    fontSize: '0.85rem',
                                    fontWeight: 600,
                                    cursor: 'pointer'
                                }}
                            >
                                Logout
                            </button>
                        </div>
                    ) : (
                        <Link to="/login" style={{
                            backgroundColor: 'var(--text-main)',
                            color: 'var(--bg-card)',
                            padding: '0.75rem 1.5rem',
                            borderRadius: '99px',
                            border: 'none',
                            fontSize: '0.9rem',
                            fontWeight: 600,
                            transition: 'transform 0.2s',
                            textDecoration: 'none',
                            display: 'inline-block'
                        }}>Login</Link>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
