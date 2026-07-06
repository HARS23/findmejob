import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import JobSearch from './pages/JobSearch';
import JobDetails from './pages/JobDetails';
import Profile from './pages/Profile';
import ApplicationTracker from './pages/ApplicationTracker';

function App() {
  const [theme, setTheme] = React.useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <Router>
      <div className="app">
        <header className="app-header">
          <div className="header-content">
            <Link to="/" className="logo">FindMeJob</Link>
            <nav className="nav-links">
              <Link to="/profile">Profile</Link>
              <Link to="/applications">Applications</Link>
            </nav>
            <div className="theme-toggle">
              <button onClick={toggleTheme} aria-label="Toggle theme">
                {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
              </button>
            </div>
          </div>
        </header>
        <main>
          <Routes>
            <Route path="/" element={<JobSearch />} />
            <Route path="/job/:id" element={<JobDetails />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/applications" element={<ApplicationTracker />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <footer className="app-footer">
          <a
            href="https://github.com/username/findmejob"
            target="_blank"
            rel="noopener noreferrer"
          >
            Fork me on <code>GitHub</code>
          </a>
        </footer>
      </div>
    </Router>
  );
}

export default App;
