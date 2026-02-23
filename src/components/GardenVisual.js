/**
 * GardenVisual.js
 * -----------------------------------------------
 * Displays the animated plant growth visualization.
 *
 * Growth Stages (based on growthLevel prop):
 *   Level 0       → 🌱 Seed         "Just planted!"
 *   Level 1–2     → 🌿 Small Plant  "Growing nicely!"
 *   Level 3–4     → 🌾 Bigger Plant "Getting stronger!"
 *   Level 5       → 🌳 Full Tree    "Fully grown!"
 *
 * Features:
 *   - Smooth CSS scale animation on each growth change
 *   - Achievement badge (🏆) when the tree is fully grown
 *   - A soil/ground visual beneath the plant
 *   - Gentle floating animation for the fully-grown tree
 *
 * Props:
 *   growthLevel  – Number (0–5) representing the current growth
 *   animateKey   – A changing key to trigger re-animation
 *
 * Accessibility:
 *   - Large emoji for clear visual feedback
 *   - No flashing; only gentle transitions
 * -----------------------------------------------
 */

import React from 'react';

const GardenVisual = ({ growthLevel, animateKey }) => {
    /**
     * getPlantData()
     * Returns the emoji and descriptive label for the current growth level.
     */
    const getPlantData = () => {
        if (growthLevel >= 5) return { emoji: '🌳', label: 'Mature Tree' };
        if (growthLevel >= 3) return { emoji: '🌾', label: 'Sprout Stage' };
        if (growthLevel >= 1) return { emoji: '🌿', label: 'Growth Stage' };
        return { emoji: '🌱', label: 'Seed Stage' };
    };

    const { emoji, label } = getPlantData();
    const isFullyGrown = growthLevel >= 5;

    return (
        <div className="garden-visual-card card">
            <div className="card-title">🏡 Your Garden</div>

            <div className="garden-scene">
                <div className="garden-ground"></div>
                <div
                    key={animateKey}
                    className={`plant-emoji growth-animate ${isFullyGrown ? 'float-gentle' : ''}`}
                >
                    {emoji}
                </div>
            </div>

            <div className="stage-label" style={{ fontWeight: 800, color: '#a0a0c0', fontSize: '1.2rem' }}>
                {label}
            </div>
        </div>
    );
};

export default GardenVisual;
