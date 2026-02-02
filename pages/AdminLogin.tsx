
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../App';
import { db } from '../db';

const AdminLogin: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { setAuth, settings } = useApp();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const creds = db.getAdminCreds();
    
    if (username === creds.username && password === creds.password) {
      setAuth({ isAuthenticated: true, username: creds.username });
      navigate('/admin');
    } else {
      setError('Invalid credentials. Please check your username and password.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a] px-4 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary blur-[120px] rounded-full" style={{ backgroundColor: settings.primaryColor }}></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary blur-[120px] rounded-full" style={{ backgroundColor: settings.primaryColor }}></div>
      </div>

      <div className="relative z-10 w-full max-w-md">
        <div className="bg-[#121212] border border-white/5 rounded-2xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">{settings.websiteName}</h1>
            <p className="text-gray-500 uppercase text-[10px] font-bold tracking-[0.2em]">Secure Admin Access</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            {error && <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-500 text-xs rounded-lg text-center">{error}</div>}
            
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-400 ml-1">Username</label>
              <input 
                required
                className="w-full h-12 bg-white/5 border border-white/10 rounded-xl px-4 text-white focus:border-primary transition-all outline-none"
                placeholder="Enter username"
                value={username}
                onChange={e => setUsername(e.target.value)}
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-400 ml-1">Password</label>
              <input 
                required
                type="password"
                className="w-full h-12 bg-white/5 border border-white/10 rounded-xl px-4 text-white focus:border-primary transition-all outline-none"
                placeholder="••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
            </div>

            <button 
              type="submit" 
              className="w-full h-12 rounded-xl text-black font-bold text-sm tracking-wide transition-all active:scale-95 shadow-[0_0_20px_rgba(244,192,37,0.1)]"
              style={{ backgroundColor: settings.primaryColor }}
            >
              Sign In
            </button>
          </form>

          <p className="text-center text-gray-600 text-[10px] mt-8">© 2024 System Protected by Nafs Security</p>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
