import React from 'react';
import { ShieldCheck, Bell } from 'lucide-react';

const Navbar = () => {
  return (
    <header className="h-16 glass-panel border-b-0 border-x-0 sticky top-0 z-40 flex items-center justify-between px-6">
      <div className="flex items-center gap-3">
        <div className="bg-brand/20 p-2 rounded-lg border border-brand/30">
          <ShieldCheck className="w-6 h-6 text-brand" />
        </div>
        <span className="text-lg font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
          AI SafeGuard
        </span>
      </div>
      <div className="flex items-center gap-4">
        <button className="p-2 rounded-full hover:bg-slate-700/50 transition-colors">
          <Bell className="w-5 h-5 text-slate-400 hover:text-white" />
        </button>
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand to-purple-600 border border-slate-600"></div>
      </div>
    </header>
  );
};

export default Navbar;
