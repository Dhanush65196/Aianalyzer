import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Sidebar from './components/layout/Sidebar';
import ModerationPage from './pages/ModerationPage';
import HistoryPage from './pages/HistoryPage';
import AdminDashboard from './pages/AdminDashboard';
import Login from './pages/Login';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('access_token');
    if (token) setIsAuthenticated(true);
  }, []);

  return (
    <Router>
      <div className="min-h-screen bg-dark-900 text-slate-200">
        <Navbar />
        <div className="flex">
          {isAuthenticated && <Sidebar />}
          <main className={`flex-1 p-8 overflow-y-auto h-[calc(100vh-4rem)] ${!isAuthenticated ? 'flex items-center justify-center' : ''}`}>
            <Routes>
              {!isAuthenticated ? (
                <Route path="*" element={<Login setIsAuthenticated={setIsAuthenticated} />} />
              ) : (
                <>
                  <Route path="/" element={<ModerationPage />} />
                  <Route path="/history" element={<HistoryPage />} />
                  <Route path="/dashboard" element={<AdminDashboard />} />
                  <Route path="*" element={<Navigate to="/" />} />
                </>
              )}
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
