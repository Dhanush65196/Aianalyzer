import React from 'react';

const StatusBadge = ({ status }) => {
  const statusConfig = {
    APPROVED: { color: 'text-emerald-400', bg: 'bg-emerald-400/10', border: 'border-emerald-400/20' },
    REVIEW: { color: 'text-amber-400', bg: 'bg-amber-400/10', border: 'border-amber-400/20' },
    BLOCKED: { color: 'text-rose-400', bg: 'bg-rose-400/10', border: 'border-rose-400/20' },
  };

  const config = statusConfig[status] || { color: 'text-slate-400', bg: 'bg-slate-400/10', border: 'border-slate-400/20' };

  return (
    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${config.bg} ${config.color} ${config.border} flex items-center gap-1.5 w-max`}>
      <span className={`w-1.5 h-1.5 rounded-full bg-current shadow-[0_0_5px_currentColor]`}></span>
      {status}
    </span>
  );
};

export default StatusBadge;
