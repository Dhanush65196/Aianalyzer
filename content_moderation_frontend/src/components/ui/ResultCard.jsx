import React from 'react';
import StatusBadge from './StatusBadge';
import { AlertCircle, CheckCircle2, AlertTriangle } from 'lucide-react';

const ResultCard = ({ result }) => {
  if (!result) return null;

  const getStatusIcon = (status) => {
    switch (status) {
      case 'APPROVED': return <CheckCircle2 className="w-10 h-10 text-emerald-400" />;
      case 'REVIEW': return <AlertTriangle className="w-10 h-10 text-amber-400" />;
      case 'BLOCKED': return <AlertCircle className="w-10 h-10 text-rose-400" />;
      default: return null;
    }
  };

  const confidencePct = Math.round(result.confidence_score * 100);

  return (
    <div className="glass-panel p-6 rounded-2xl flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-dark-900 rounded-xl border border-slate-700/50 shadow-inner">
            {getStatusIcon(result.status)}
          </div>
          <div>
            <h3 className="text-xl font-bold text-white mb-1">Analysis Complete</h3>
            <StatusBadge status={result.status} />
          </div>
        </div>
        <div className="text-right">
          <div className="text-sm text-slate-400 mb-1 font-medium uppercase tracking-wider">Confidence</div>
          <div className="text-2xl font-bold text-white">{confidencePct}%</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-dark-900/50 p-4 rounded-xl border border-slate-700/30">
          <div className="text-sm text-slate-400 mb-1">Category</div>
          <div className="text-lg font-semibold text-slate-200">{result.category}</div>
        </div>
        <div className="bg-dark-900/50 p-4 rounded-xl border border-slate-700/30">
          <div className="text-sm text-slate-400 mb-1">Reasoning</div>
          <div className="text-sm text-slate-300 leading-relaxed">{result.reason}</div>
        </div>
      </div>

      <div>
        <div className="flex justify-between text-xs text-slate-400 mb-2">
          <span>Certainty Level</span>
          <span>{confidencePct}%</span>
        </div>
        <div className="h-2 w-full bg-dark-900 rounded-full overflow-hidden">
          <div 
            className="h-full bg-brand transition-all duration-1000 ease-out relative"
            style={{ width: `${confidencePct}%` }}
          >
             <div className="absolute top-0 right-0 bottom-0 left-0 bg-gradient-to-r from-transparent to-white/20"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultCard;
