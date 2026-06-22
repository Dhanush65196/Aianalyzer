import React from 'react';
import { NavLink } from 'react-router-dom';
import { ShieldAlert, History, LayoutDashboard } from 'lucide-react';

const Sidebar = () => {
  const navItems = [
    { to: '/', icon: ShieldAlert, label: 'Moderate' },
    { to: '/history', icon: History, label: 'History' },
    { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  ];

  return (
    <aside className="w-64 glass-panel border-y-0 border-l-0 min-h-[calc(100vh-4rem)] p-4 flex flex-col gap-2">
      <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 ml-3">
        Menu
      </div>
      {navItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
              isActive
                ? 'bg-brand/20 text-brand font-medium border border-brand/30 shadow-[0_0_15px_rgba(59,130,246,0.15)]'
                : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
            }`
          }
        >
          <item.icon className="w-5 h-5" />
          {item.label}
        </NavLink>
      ))}
    </aside>
  );
};

export default Sidebar;
