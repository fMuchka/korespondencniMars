import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

// Ensure no horizontal scroll on mobile
document.documentElement.style.width = '100%';
document.documentElement.style.overflowX = 'hidden';
if (document.body) {
  document.body.style.width = '100%';
  document.body.style.overflowX = 'hidden';
}

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
