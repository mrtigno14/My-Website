import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSun, faMoon } from '@fortawesome/free-solid-svg-icons';

// Start from the visitor's saved choice, or their device's setting if they never picked one
function getInitialDarkMode() {
  try {
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
  } catch (e) {}
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function DarkModeToggle() {
  const [darkMode, setDarkMode] = useState(getInitialDarkMode);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    const next = !darkMode;
    setDarkMode(next);
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light');
    } catch (e) {}
  };

  return (
    <button onClick={toggleDarkMode} className="dark-mode-button" aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}>
      <FontAwesomeIcon icon={darkMode ? faSun : faMoon} />
    </button>
  );

}

export default DarkModeToggle;
