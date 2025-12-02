import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css'; // This is conceptual, as we aren't creating css files, but good practice for imports

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
