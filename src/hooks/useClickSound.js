import { useEffect, useCallback } from 'react';

const useClickSound = () => {
    const playSound = useCallback(() => {
        // Check if sound is enabled
        const isEnabled = localStorage.getItem('sound-enabled') !== 'false';
        if (!isEnabled) return;

        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;

        const ctx = new AudioContext();
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);

        // Soft "Tap" Sound Configuration
        oscillator.type = 'sine';
        // Lower pitch for a more subtle, premium feel
        oscillator.frequency.setValueAtTime(600, ctx.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.15);

        // Softer attack and release
        gainNode.gain.setValueAtTime(0.08, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);

        oscillator.start(ctx.currentTime);
        oscillator.stop(ctx.currentTime + 0.15);
    }, []);

    useEffect(() => {
        const handleClick = (e) => {
            const target = e.target.closest('button, a, [role="button"], input[type="submit"], input[type="button"], .clickable');
            if (target) {
                playSound();
            }
        };

        window.addEventListener('click', handleClick);
        return () => window.removeEventListener('click', handleClick);
    }, [playSound]);

    return playSound;
};

export default useClickSound;
