import React, { useState, useEffect } from 'react';
import GlassContainer from '../components/ui/GlassContainer';
import StatusBadge from '../components/ui/StatusBadge';
import { Search, Filter } from 'lucide-react';

const HistoryPage = () => {
  const [history, setHistory] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('ALL');

  useEffect(() => {
    // Mock data for frontend demonstration
    const mockData = [
      { id: '1', text: 'This is a great product!', status: 'APPROVED', category: 'SAFE', timestamp: '2023-10-27 10:00' },
      { id: '2', text: 'I hate everyone here.', status: 'BLOCKED', category: 'HATE', timestamp: '2023-10-27 10:15' },
      { id: '3', text: 'Check out this crypto link', status: 'REVIEW', category: 'SPAM', timestamp: '2023-10-27 10:30' },
      { id: '4', text: 'Totally safe and normal text.', status: 'APPROVED', category: 'SAFE', timestamp: '2023-10-27 11:00' },
    ];
    setHistory(mockData);
  }, []);

  const filteredHistory = history.filter(item => {
    const matchesSearch = item.text.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'ALL' || item.status === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Prompt History</h1>
          <p className="text-slate-400">View and filter past moderation requests.</p>
        </div>
        
        <div className="flex gap-4">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input 
              type="text" 
              placeholder="Search text..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-dark-900 border border-slate-700 text-slate-200 rounded-xl pl-10 pr-4 py-2 focus:outline-none focus:border-brand w-64 transition-colors"
            />
          </div>
          <div className="relative">
            <Filter className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <select 
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="bg-dark-900 border border-slate-700 text-slate-200 rounded-xl pl-10 pr-8 py-2 focus:outline-none focus:border-brand appearance-none transition-colors"
            >
              <option value="ALL">All Statuses</option>
              <option value="APPROVED">Approved</option>
              <option value="REVIEW">Review</option>
              <option value="BLOCKED">Blocked</option>
            </select>
          </div>
        </div>
      </div>

      <GlassContainer className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-dark-900/50 border-b border-slate-700/50 text-slate-400 text-sm uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 font-medium">Timestamp</th>
                <th className="px-6 py-4 font-medium">Text Snippet</th>
                <th className="px-6 py-4 font-medium">Category</th>
                <th className="px-6 py-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50">
              {filteredHistory.map((item) => (
                <tr key={item.id} className="hover:bg-slate-800/30 transition-colors">
                  <td className="px-6 py-4 text-slate-300 text-sm whitespace-nowrap">{item.timestamp}</td>
                  <td className="px-6 py-4 text-slate-200 max-w-md truncate">{item.text}</td>
                  <td className="px-6 py-4 text-slate-300 text-sm">{item.category}</td>
                  <td className="px-6 py-4">
                    <StatusBadge status={item.status} />
                  </td>
                </tr>
              ))}
              {filteredHistory.length === 0 && (
                <tr>
                  <td colSpan="4" className="px-6 py-8 text-center text-slate-500">
                    No results found matching your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </GlassContainer>
    </div>
  );
};

export default HistoryPage;
