/**
 * ProgressBar.js
 * -----------------------------------------------
 * A reusable progress bar component used to show:
 *   - ☀️ Sunlight meter  (tracks correct answers)
 *   - 💧 Water meter     (tracks total attempts / engagement)
 *   - 🌱 Growth stage    (tracks plant level)
 *
 * Props:
 *   label   – The text label displayed above the bar
 *   value   – Current progress value
 *   max     – Maximum progress value
 *   emoji   – Emoji icon shown next to the label
 *   type    – CSS class for color theme ('sunlight', 'water', 'growth')
 *
 * Accessibility:
 *   - Large readable label text
 *   - Smooth fill animation (no flashing)
 *   - Clear percentage display
 * -----------------------------------------------
 */

import React from 'react';

const ProgressBar = ({ label, value, max, emoji, type }) => {
    const percentage = Math.min((value / max) * 100, 100);

    return (
        <div className="progress-bar-wrapper">
            <div className="progress-bar-label">
                <span>
                    {emoji} {label}
                </span>
                <span className="progress-value-text">
                    {value} / {max}
                </span>
            </div>

            <div className="progress-bar-track">
                <div
                    className={`progress-bar-fill ${type}`}
                    style={{ width: `${percentage}%` }}
                    role="progressbar"
                />
            </div>
        </div>
    );
};

export default ProgressBar;
