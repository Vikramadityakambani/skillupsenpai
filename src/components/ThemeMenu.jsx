import React, { useState, useRef, useEffect } from 'react';
import { Palette, ChevronDown, Moon, Sun, Type } from 'lucide-react';

const ThemeMenu = () => {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef(null);

    // State for visual feedback
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
    const [primaryColor, setPrimaryColor] = useState(localStorage.getItem('color-theme') || 'default');
    const [textColor, setTextColor] = useState(localStorage.getItem('text-color-theme') || 'default');

    // Close when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Theme Logic
    const toggleTheme = () => {
        const newTheme = theme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    };

    const setPrimary = (color) => {
        setPrimaryColor(color);
        if (color === 'default') document.documentElement.removeAttribute('data-color');
        else document.documentElement.setAttribute('data-color', color);
        localStorage.setItem('color-theme', color);
    };

    const setText = (color) => {
        setTextColor(color);
        if (color === 'default') document.documentElement.removeAttribute('data-text-color');
        else document.documentElement.setAttribute('data-text-color', color);
        localStorage.setItem('text-color-theme', color);
    };

    // Sound Logic
    const [soundEnabled, setSoundEnabled] = useState(localStorage.getItem('sound-enabled') !== 'false');

    const toggleSound = () => {
        const newState = !soundEnabled;
        setSoundEnabled(newState);
        localStorage.setItem('sound-enabled', newState);
    };

    const primaryColors = [
        { name: 'default', value: '#4F46E5', label: 'Purple' },
        { name: 'red', value: '#EF4444', label: 'Red' },
        { name: 'green', value: '#10B981', label: 'Green' }
    ];

    const textColors = [
        { name: 'default', value: '#6B7280', label: 'Gray' },
        { name: 'blue', value: '#1E3A8A', label: 'Blue' },
        { name: 'contrast', value: '#000000', label: 'Contrast' }
    ];

    return (
        <div style={{ position: 'relative' }} ref={menuRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border)',
                    padding: '0.5rem 1rem',
                    borderRadius: '12px',
                    color: 'var(--text-main)',
                    fontSize: '0.875rem',
                    fontWeight: 500,
                    cursor: 'pointer'
                }}
            >
                <Palette size={18} />
                Theme
                <ChevronDown size={14} style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.2s' }} />
            </button>

            {isOpen && (
                <div style={{
                    position: 'absolute',
                    top: '120%',
                    right: 0,
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border)',
                    borderRadius: '16px',
                    padding: '1.5rem',
                    width: '260px',
                    boxShadow: 'var(--shadow-lg)',
                    zIndex: 1000
                }}>
                    {/* Section: Mode */}
                    <div style={{ marginBottom: '1.5rem' }}>
                        <h6 style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.75rem', letterSpacing: '0.05em' }}>Mode</h6>
                        <button
                            onClick={toggleTheme}
                            style={{
                                width: '100%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                padding: '0.5rem',
                                borderRadius: '8px',
                                background: 'var(--bg-body)',
                                border: '1px solid var(--border)',
                                color: 'var(--text-main)',
                                fontSize: '0.875rem',
                                cursor: 'pointer'
                            }}
                        >
                            <span>{theme === 'light' ? 'Light Mode' : 'Dark Mode'}</span>
                            {theme === 'light' ? <Sun size={16} /> : <Moon size={16} />}
                        </button>
                    </div>

                    {/* Section: Primary Color */}
                    <div style={{ marginBottom: '1.5rem' }}>
                        <h6 style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.75rem', letterSpacing: '0.05em' }}>Brand Color</h6>
                        <div className="flex gap-2">
                            {primaryColors.map((c) => (
                                <button
                                    key={c.name}
                                    onClick={() => setPrimary(c.name)}
                                    style={{
                                        width: '24px',
                                        height: '24px',
                                        borderRadius: '50%',
                                        backgroundColor: c.value,
                                        border: primaryColor === c.name ? '2px solid var(--text-main)' : '2px solid transparent',
                                        cursor: 'pointer',
                                        padding: 0
                                    }}
                                    title={c.label}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Section: Text Color */}
                    <div style={{ marginBottom: '1.5rem' }}>
                        <h6 style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.75rem', letterSpacing: '0.05em' }}>Text Color</h6>
                        <div className="flex gap-2">
                            {textColors.map((c) => (
                                <button
                                    key={c.name}
                                    onClick={() => setText(c.name)}
                                    style={{
                                        width: '24px',
                                        height: '24px',
                                        borderRadius: '4px',
                                        backgroundColor: c.value,
                                        border: textColor === c.name ? '2px solid var(--primary)' : '1px solid var(--border)',
                                        cursor: 'pointer',
                                        padding: 0
                                    }}
                                    title={c.label}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Section: Sound */}
                    <div>
                        <h6 style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.75rem', letterSpacing: '0.05em' }}>Sound Effects</h6>
                        <button
                            onClick={toggleSound}
                            style={{
                                width: '100%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                padding: '0.5rem',
                                borderRadius: '8px',
                                background: 'var(--bg-body)',
                                border: '1px solid var(--border)',
                                color: 'var(--text-main)',
                                fontSize: '0.875rem',
                                cursor: 'pointer'
                            }}
                        >
                            <span>{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
                            <div style={{
                                width: '32px',
                                height: '18px',
                                background: soundEnabled ? 'var(--primary)' : 'var(--text-muted)',
                                borderRadius: '99px',
                                position: 'relative',
                                transition: 'background 0.2s'
                            }}>
                                <div style={{
                                    width: '14px',
                                    height: '14px',
                                    background: 'white',
                                    borderRadius: '50%',
                                    position: 'absolute',
                                    top: '2px',
                                    left: soundEnabled ? '16px' : '2px',
                                    transition: 'left 0.2s'
                                }} />
                            </div>
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ThemeMenu;
