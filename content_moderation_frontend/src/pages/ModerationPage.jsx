import React, { useState } from 'react';
import { moderationService } from '../services/api';
import GlassContainer from '../components/ui/GlassContainer';
import ResultCard from '../components/ui/ResultCard';
import { ShieldCheck, Loader2 } from 'lucide-react';

const ModerationPage = () => {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    if (!text.trim()) return;
    
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const data = await moderationService.analyzeText(text);
      setResult(data);
      setLoading(false);
    } catch (err) {
      setError('Failed to analyze text. Ensure backend is running.');
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Content Moderation</h1>
        <p className="text-slate-400">Analyze text against safety policies using the AI engine.</p>
      </div>

      <GlassContainer className="space-y-4">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter text to analyze..."
          className="w-full h-40 bg-dark-900 border border-slate-700 rounded-xl p-4 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition-all resize-none"
        />
        
        <div className="flex items-center justify-between">
          <div className="text-sm text-slate-500">
            {text.length} characters
          </div>
          <button
            onClick={handleAnalyze}
            disabled={!text.trim() || loading}
            className={`px-6 py-2.5 rounded-xl font-semibold flex items-center gap-2 transition-all duration-300 ${
              !text.trim() || loading
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                : 'bg-brand text-white hover:bg-brand-hover hover:shadow-[0_0_20px_rgba(59,130,246,0.4)]'
            }`}
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <ShieldCheck className="w-5 h-5" />
            )}
            {loading ? 'Analyzing...' : 'Analyze Content'}
          </button>
        </div>
        {error && <div className="text-rose-400 text-sm mt-2">{error}</div>}
      </GlassContainer>

      {result && <ResultCard result={result} />}
    </div>
  );
};

export default ModerationPage;
