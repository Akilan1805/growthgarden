# 🌱 GrowthGarden: Visual Math Progress Tracker

GrowthGarden is an autism-friendly, visually engaging web application designed to help children track their mathematical progress through the calming metaphor of a growing garden.

## � Features

- **Visual Math**: Interactive, visual representation of addition problems (e.g., counting apples) instead of just raw numbers.
- **Calm UI Aesthetics**: Premium dark mode theme with soft pastel accents, rounded shapes, and a lack of harsh contrasts to prevent sensory overstimulation.
- **Positive Reinforcement**: Focus on growth and achievement without negative scoring. Wrong answers provide gentle hints without deducting progress.
- **Progress Tracking**: Visual indicators for daily activity ("Sunlight", "Water") and overall growth.
- **Achievement System**: A fully-grown tree rewards the child, complete with a downloadable "Math Champion" certificate.

## 🛠️ Technology Stack

- **React.js**: For the component-based UI.
- **Recharts**: For rendering the daily progress bar chart.
- **React-Screen-Capture**: For generating downloadable achievement certificates.
- **CSS3**: For custom animations (`@keyframes`), dark mode styling, and responsive layout.

## 🚀 Getting Started

### Prerequisites
Make sure you have Node.js and npm installed on your machine.

### Installation

1. Navigate to the project directory:
   ```bash
   cd lab2fullstack
   ```
2. Install the dependencies:
   ```bash
   npm install
   ```

### Running the App

To run the application in development mode:
```bash
npm start
```
The app will launch in your default browser at `http://localhost:3000`.

## � Design Philosophy

GrowthGarden was built with specific accessibility principles in mind:
- **No Timers**: Reduces anxiety by allowing the user to solve problems at their own pace.
- **Smooth Animations**: Uses gentle CSS transitions (e.g., `float-gentle`, `growPop`) rather than flashing or sudden movements.
- **Readable Typography**: Uses the 'Nunito' font for clear, friendly text legibility.
- **Visual Feedback**: Success is celebrated through the visual growth of a plant from seed to mature tree, paired with encouraging text.
