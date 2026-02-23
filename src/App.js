/**
 * App.js — GrowthGarden: Visual Math Progress Tracker for Autism Learning
 * ========================================================================
 *
 * This is the main application component that orchestrates the entire game.
 *
 * How it works:
 *   1. A random addition question (1–10) is generated.
 *   2. The child types an answer and submits it.
 *   3. Correct answer → plant grows, progress bars fill, encouraging message.
 *   4. Wrong answer → gentle hint shown, progress is NEVER reduced.
 *   5. After 5 correct answers → fully grown tree 🌳 + achievement badge 🏆.
 *
 * State variables:
 *   - num1, num2          : The two numbers in the addition question
 *   - userAnswer          : The child's typed answer
 *   - growthLevel         : Plant growth stage (0–5)
 *   - correctCount        : Total correct answers in this session
 *   - totalAttempts       : Total questions attempted
 *   - feedback            : { message, type } for the feedback display
 *   - animateKey          : Incremented to trigger CSS re-animation
 *   - dailyProgress       : Array for the bar chart tracking daily answers
 *
 * Design Principles:
 *   - No negative feedback language
 *   - No timer or countdown
 *   - Visual reinforcement over numeric scoring
 *   - Calm pastel UI with smooth animations
 * ========================================================================
 */

import React, { useState, useEffect, useCallback } from 'react';
import './App.css';

// Import child components
import MathQuestion from './components/MathQuestion';
import GardenVisual from './components/GardenVisual';
import ProgressBar from './components/ProgressBar';

// Import Recharts components for the daily progress bar chart
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from 'recharts';

function App() {
    // --- State Management ---

    // The two numbers for the current addition question
    const [num1, setNum1] = useState(0);
    const [num2, setNum2] = useState(0);

    // The child's current answer in the input box
    const [userAnswer, setUserAnswer] = useState('');

    // Plant growth level: 0 (seed) → 5 (full tree)
    const [growthLevel, setGrowthLevel] = useState(0);

    // Counters for tracking performance
    const [correctCount, setCorrectCount] = useState(0);
    const [totalAttempts, setTotalAttempts] = useState(0);

    // Feedback message shown after each answer
    const [feedback, setFeedback] = useState({
        message: '🌱 Answer the question to grow your garden!',
        type: 'neutral',
    });

    // Key that changes to trigger growth animation replay
    const [animateKey, setAnimateKey] = useState(0);

    // Daily progress data for the bar chart (bonus feature)
    const [dailyProgress, setDailyProgress] = useState([
        { day: 'Mon', correct: 0 },
        { day: 'Tue', correct: 0 },
        { day: 'Wed', correct: 0 },
        { day: 'Thu', correct: 0 },
        { day: 'Fri', correct: 0 },
    ]);

    // New state for Gardener Name
    const [gardenerName, setGardenerName] = useState('Little Gardener');

    /**
     * generateQuestion()
     * Creates a new random addition question with numbers between 1 and 10.
     * Wrapped in useCallback so it can be safely used in useEffect.
     */
    const generateQuestion = useCallback(() => {
        const a = Math.floor(Math.random() * 10) + 1; // 1–10
        const b = Math.floor(Math.random() * 10) + 1; // 1–10
        setNum1(a);
        setNum2(b);
        setUserAnswer(''); // Clear the input for the new question
    }, []);

    // Generate the first question when the app loads
    useEffect(() => {
        generateQuestion();
    }, [generateQuestion]);

    /**
     * handleSubmit()
     * Called when the child submits their answer.
     * - Checks if the answer is correct.
     * - Updates growth, counters, and feedback accordingly.
     * - NEVER reduces progress on a wrong answer.
     */
    const handleSubmit = () => {
        // Don't process empty answers
        if (userAnswer.trim() === '') return;

        const answer = parseInt(userAnswer, 10);
        const correctAnswer = num1 + num2;

        setTotalAttempts((prev) => prev + 1);

        if (answer === correctAnswer) {
            // --- Correct Answer ---
            const newCorrectCount = correctCount + 1;
            setCorrectCount(newCorrectCount);

            // Grow the plant (cap at level 5)
            const newGrowthLevel = Math.min(growthLevel + 1, 5);
            setGrowthLevel(newGrowthLevel);

            // Trigger growth animation by changing the key
            setAnimateKey((prev) => prev + 1);

            // Choose an encouraging feedback message
            const messages = [
                '🎉 Wonderful! Your plant is growing!',
                '⭐ Great job! Keep going!',
                '🌟 Amazing work! Look at your garden grow!',
                '💚 Perfect! You are doing so well!',
                '🌈 Fantastic! Your garden loves you!',
            ];
            const randomMsg = messages[Math.floor(Math.random() * messages.length)];

            // Special message when tree is fully grown
            if (newGrowthLevel >= 5) {
                setFeedback({
                    message: '🌳🏆 Your tree is fully grown! You are a math garden champion!',
                    type: 'correct',
                });
            } else {
                setFeedback({ message: randomMsg, type: 'correct' });
            }

            // Update daily progress chart (add to today — using Friday as demo)
            setDailyProgress((prev) => {
                const updated = [...prev];
                // Update the last day entry as "today"
                const todayIndex = updated.length - 1;
                updated[todayIndex] = {
                    ...updated[todayIndex],
                    correct: updated[todayIndex].correct + 1,
                };
                return updated;
            });

            // Generate a new question after a short delay
            setTimeout(() => {
                generateQuestion();
            }, 1200);
        } else {
            // --- Wrong Answer ---
            // Show a gentle hint — NEVER reduce progress
            setFeedback({
                message: `💡 Almost! Try again. Hint: ${num1} + ${num2} is a little ${answer < correctAnswer ? 'more' : 'less'
                    } than ${answer}.`,
                type: 'wrong',
            });
            // Clear the input so they can try again
            setUserAnswer('');
        }
    };

    /**
     * handleReset()
     * Resets the entire garden to the starting state.
     * Used for the "Reset Garden" button.
     */
    const handleReset = () => {
        setGrowthLevel(0);
        setCorrectCount(0);
        setTotalAttempts(0);
        setAnimateKey(0);
        setFeedback({
            message: '🌱 New garden started! Let\'s grow together!',
            type: 'neutral',
        });
        setDailyProgress([
            { day: 'Mon', correct: 0 },
            { day: 'Tue', correct: 0 },
            { day: 'Wed', correct: 0 },
            { day: 'Thu', correct: 0 },
            { day: 'Fri', correct: 0 },
        ]);
        generateQuestion();
    };

    // Calculate accuracy percentage (avoid division by zero)
    const accuracy =
        totalAttempts > 0 ? Math.round((correctCount / totalAttempts) * 100) : 0;

    return (
        <div className={`app-container ${growthLevel >= 5 ? 'fully-grown' : ''}`}>
            {/* --- App Header --- */}
            <header className="app-header">
                <h1>🌱 GrowthGarden</h1>
                <p className="subtitle">Visual Math Progress Tracker for Autism Learning</p>
            </header>

            {/* --- Main Game Grid: Question + Garden side by side --- */}
            <div className="game-grid">
                {/* Math Question — spans full width */}
                <MathQuestion
                    num1={num1}
                    num2={num2}
                    userAnswer={userAnswer}
                    onAnswerChange={setUserAnswer}
                    onSubmit={handleSubmit}
                    feedback={feedback}
                />

                {/* Garden Visualization */}
                <GardenVisual growthLevel={growthLevel} animateKey={animateKey} />

                {/* Progress Bars & Stats */}
                <div className="card">
                    <div className="card-title">📊 Progress</div>

                    {/* Sunlight bar — tracks correct answers out of 5 */}
                    <ProgressBar
                        label="Sunlight"
                        value={correctCount}
                        max={5}
                        emoji="☀️"
                        type="sunlight"
                    />

                    {/* Water bar — tracks total engagement / attempts */}
                    <ProgressBar
                        label="Water"
                        value={Math.min(totalAttempts, 10)}
                        max={10}
                        emoji="💧"
                        type="water"
                    />

                    {/* Growth bar — maps directly to plant level */}
                    <ProgressBar
                        label="Growth"
                        value={growthLevel}
                        max={5}
                        emoji="🌿"
                        type="growth"
                    />

                    {/* Gardener Name Input */}
                    <div className="name-input-section">
                        <label className="progress-bar-label">Gardener Name:</label>
                        <input
                            type="text"
                            className="name-input"
                            value={gardenerName}
                            onChange={(e) => setGardenerName(e.target.value)}
                        />
                    </div>

                    {/* Stats Grid */}
                    <div className="stats-grid">
                        <div className="stat-item">
                            <div className="stat-value">{accuracy}%</div>
                            <div className="stat-label">Accuracy</div>
                        </div>
                        <div className="stat-item">
                            <button className="reset-inline-btn" onClick={handleReset}>
                                🗑️ Reset
                            </button>
                        </div>
                    </div>

                    {/* Get Certificate Button */}
                    <button className="certificate-btn">
                        📜 Get Certificate
                    </button>
                </div>
            </div>

            {/* --- Bottom Section: Daily Progress Chart + Actions --- */}
            <div className="bottom-section">
                {/* Daily Progress Bar Chart (Recharts) */}
                <div className="card">
                    <div className="card-title">📅 Daily Progress</div>
                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={dailyProgress}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                                <XAxis dataKey="day" stroke="#5a7d5a" fontSize={14} fontWeight={600} />
                                <YAxis stroke="#5a7d5a" fontSize={12} />
                                <Tooltip
                                    contentStyle={{
                                        background: '#fff',
                                        border: '2px solid #a5d6a7',
                                        borderRadius: '12px',
                                        fontFamily: 'Nunito',
                                    }}
                                />
                                <Bar
                                    dataKey="correct"
                                    fill="#66bb6a"
                                    radius={[8, 8, 0, 0]}
                                    name="Correct Answers"
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Actions: Reset + Accuracy */}
                <div className="card">
                    <div className="card-title">🎮 Actions</div>
                    <div className="actions-section">
                        {/* Reset Garden Button */}
                        <button className="reset-btn" onClick={handleReset}>
                            🔄 Reset Garden
                        </button>

                        {/* Accuracy Display */}
                        <div className="accuracy-display">
                            🎯 Accuracy: {accuracy}%
                        </div>

                        {/* Growth Stage Text */}
                        <div className="accuracy-display">
                            🌱 Growth Stage: {growthLevel} / 5
                        </div>
                    </div>
                </div>
            </div>

            {/* --- Footer --- */}
            <footer className="app-footer">
                Made with 💚 for autism-friendly learning
            </footer>
        </div>
    );
}

export default App;
