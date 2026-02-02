
import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../App';

interface Props {
  children: React.ReactNode;
}

const AdminLayout: React.FC<Props> = ({ children }) => {
  const { settings, auth, setAuth } = useApp();
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { label: 'Dashboard', icon: 'dashboard', path: '/admin' },
    { label: 'Orders', icon: 'shopping_bag', path: '/admin/orders' },
    { label: 'Inventory', icon: 'inventory_2', path: '/admin/inventory' },
    { label: 'Customizer', icon: 'palette', path: '/admin/customizer' },
  ];

  const handleLogout = () => {
    setAuth({ isAuthenticated: false, username: null });
    navigate('/');
  };

  return (
    <div className="flex h-screen bg-[#121212] text-white font-display overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/5 flex flex-col shrink-0">
        <div className="p-8">
          <Link to="/" className="text-primary text-xl font-bold tracking-tight block mb-1" style={{ color: settings.primaryColor }}>{settings.websiteName}</Link>
          <p className="text-gray-500 text-[10px] font-bold uppercase tracking-[0.2em]">Administration</p>
        </div>

        <nav className="flex-1 px-4 flex flex-col gap-1">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                location.pathname === item.path 
                ? 'bg-primary text-black font-bold' 
                : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
              style={location.pathname === item.path ? { backgroundColor: settings.primaryColor } : {}}
            >
              <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
              <span className="text-sm">{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="p-6 border-t border-white/5">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">logout</span>
            <span className="text-sm font-bold">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 border-b border-white/5 bg-[#1a1a1a] flex items-center justify-between px-8 z-10">
          <div className="text-sm text-gray-500">
            Admin <span className="mx-2">/</span> <span className="text-white font-medium capitalize">{location.pathname.split('/').pop() || 'Overview'}</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs text-gray-400">Logged in as <b>{auth.username}</b></span>
            <div className="size-8 rounded-full bg-primary flex items-center justify-center text-black font-bold text-xs" style={{ backgroundColor: settings.primaryColor }}>
              {auth.username?.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
