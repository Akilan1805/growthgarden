import React from 'react';
import ReactDOM from 'react-dom/client';
import './App.css';
import App from './App';

// Render the main App component into the root DOM element
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
