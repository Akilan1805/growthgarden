/**
 * MathQuestion.js
 * -----------------------------------------------
 * Displays a simple addition question and input area.
 *
 * Features:
 *   - Shows the current question (e.g., "3 + 7 = ?")
 *   - Large input box for typing the answer
 *   - Submit button with gentle hover effect
 *   - Gentle feedback message (correct / hint)
 *   - Supports submitting via Enter key (accessibility)
 *
 * Props:
 *   num1          – First number in the addition
 *   num2          – Second number in the addition
 *   userAnswer    – Current value in the input box (controlled)
 *   onAnswerChange – Handler when input value changes
 *   onSubmit      – Handler when the answer is submitted
 *   feedback      – Object { message, type } for feedback display
 *
 * Accessibility:
 *   - Large, clear text
 *   - No timer or countdown (reduces anxiety)
 *   - Gentle, encouraging feedback language
 *   - Enter-key support
 * -----------------------------------------------
 */

import React from 'react';

const MathQuestion = ({ num1, num2, userAnswer, onAnswerChange, onSubmit, feedback }) => {

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            onSubmit();
        }
    };

    /**
     * renderItems()
     * Helper to render a grid of emojis for visual learning.
     */
    const renderItems = (count, emoji) => (
        <div className="items-grid">
            {[...Array(count)].map((_, i) => (
                <span key={i} className="item-emoji">{emoji}</span>
            ))}
        </div>
    );

    return (
        <div className="math-question-card card">
            <div className="card-title">🍎 Math Quest</div>

            <div className="question-display">
                {/* Visual Area */}
                <div className="visual-math-area">
                    <div className="item-group">
                        {renderItems(num1, '🍎')}
                        <div className="group-count">{num1}</div>
                    </div>

                    <div className="math-symbol">+</div>

                    <div className="item-group">
                        {renderItems(num2, '🍎')}
                        <div className="group-count">{num2}</div>
                    </div>

                    <div className="math-symbol">=</div>

                    <div className="item-group">
                        <div className="items-grid">
                            <span className="item-emoji" style={{ fontSize: '3rem' }}>🧺</span>
                        </div>
                        <div className="group-count">?</div>
                    </div>
                </div>

                <div className="answer-section">
                    <input
                        type="number"
                        className="answer-input"
                        value={userAnswer}
                        onChange={(e) => onAnswerChange(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="?"
                        aria-label="Type your answer"
                        autoFocus
                    />
                    <button className="submit-btn" onClick={onSubmit}>
                        Grow! 🌱
                    </button>
                </div>
            </div>

            {feedback && (
                <div className={`feedback ${feedback.type}`}>
                    {feedback.message}
                </div>
            )}
        </div>
    );
};

export default MathQuestion;
