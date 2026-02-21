import React, { useEffect, useState } from 'react';
import { Type } from 'lucide-react';

const TextColorPicker = () => {
    const [textColor, setTextColor] = useState(localStorage.getItem('text-color-theme') || 'default');

    useEffect(() => {
        if (textColor === 'default') {
            document.documentElement.removeAttribute('data-text-color');
        } else {
            document.documentElement.setAttribute('data-text-color', textColor);
        }
        localStorage.setItem('text-color-theme', textColor);
    }, [textColor]);

    const textColors = [
        { name: 'default', value: '#6B7280', label: 'Default Gray' },
        { name: 'blue', value: '#1E3A8A', label: 'Navy Blue' },
        { name: 'contrast', value: '#000000', label: 'High Contrast' }
    ];

    return (
        <div className="flex gap-2 items-center" style={{ marginRight: '1rem', borderLeft: '1px solid var(--border)', paddingLeft: '1rem' }}>
            <Type size={16} color="var(--text-muted)" style={{ marginRight: '0.25rem' }} />
            {textColors.map((c) => (
                <button
                    key={c.name}
                    onClick={() => setTextColor(c.name)}
                    style={{
                        width: '20px',
                        height: '20px',
                        borderRadius: '4px',
                        backgroundColor: c.value,
                        border: textColor === c.name ? `2px solid var(--primary)` : '1px solid var(--border)',
                        cursor: 'pointer',
                        padding: 0,
                        transition: 'transform 0.2s',
                        transform: textColor === c.name ? 'scale(1.2)' : 'scale(1)'
                    }}
                    title={c.label}
                    aria-label={`Set text color to ${c.label}`}
                />
            ))}
        </div>
    );
};

export default TextColorPicker;
