import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/api';
import GlassContainer from '../components/ui/GlassContainer';

const Login = ({ setIsAuthenticated }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (isRegister) {
        await authService.register(username, password);
        const data = await authService.login(username, password);
        localStorage.setItem('access_token', data.access_token);
        setIsAuthenticated(true);
        navigate('/');
      } else {
        const data = await authService.login(username, password);
        localStorage.setItem('access_token', data.access_token);
        setIsAuthenticated(true);
        navigate('/');
      }
    } catch (err) {
      setError(err.response?.data?.detail || 'Authentication failed');
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center">
      <GlassContainer className="w-full max-w-md">
        <h2 className="text-2xl font-bold text-white mb-6 text-center">
          {isRegister ? 'Create Account' : 'Welcome Back'}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-slate-400 mb-1">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="w-full bg-dark-900 border border-slate-700 rounded-xl p-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-brand"
            />
          </div>
          <div>
            <label className="block text-sm text-slate-400 mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full bg-dark-900 border border-slate-700 rounded-xl p-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-brand"
            />
          </div>
          {error && <div className="text-rose-400 text-sm">{error}</div>}
          <button
            type="submit"
            className="w-full bg-brand text-white font-semibold py-3 rounded-xl hover:bg-brand-hover transition-colors"
          >
            {isRegister ? 'Register' : 'Login'}
          </button>
        </form>
        <div className="mt-4 text-center text-sm text-slate-400">
          <button onClick={() => setIsRegister(!isRegister)} className="hover:text-white transition-colors">
            {isRegister ? 'Already have an account? Login' : "Don't have an account? Register"}
          </button>
        </div>
      </GlassContainer>
    </div>
  );
};

export default Login;
