import React, { useEffect, useState } from 'react';

const ColorPicker = () => {
    const [color, setColor] = useState(localStorage.getItem('color-theme') || 'default');

    useEffect(() => {
        if (color === 'default') {
            document.documentElement.removeAttribute('data-color');
        } else {
            document.documentElement.setAttribute('data-color', color);
        }
        localStorage.setItem('color-theme', color);
    }, [color]);

    const colors = [
        { name: 'default', value: '#4F46E5', label: 'Purple' },
        { name: 'red', value: '#EF4444', label: 'Red' },
        { name: 'green', value: '#10B981', label: 'Green' }
    ];

    return (
        <div className="flex gap-2 items-center" style={{ marginRight: '1rem' }}>
            {colors.map((c) => (
                <button
                    key={c.name}
                    onClick={() => setColor(c.name)}
                    style={{
                        width: '20px',
                        height: '20px',
                        borderRadius: '50%',
                        backgroundColor: c.value,
                        border: color === c.name ? `2px solid var(--text-main)` : '2px solid transparent',
                        cursor: 'pointer',
                        padding: 0,
                        transition: 'transform 0.2s',
                        transform: color === c.name ? 'scale(1.2)' : 'scale(1)'
                    }}
                    title={c.label}
                    aria-label={`Set theme to ${c.label}`}
                />
            ))}
        </div>
    );
};

export default ColorPicker;
