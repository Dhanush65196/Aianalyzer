import React from 'react';
import GlassContainer from '../components/ui/GlassContainer';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Activity, CheckCircle, AlertTriangle, XCircle } from 'lucide-react';

const AdminDashboard = () => {
  // Mock Data
  const stats = [
    { label: 'Total Requests', value: '1,248', icon: Activity, color: 'text-brand' },
    { label: 'Approved', value: '982', icon: CheckCircle, color: 'text-emerald-400' },
    { label: 'Review Needed', value: '86', icon: AlertTriangle, color: 'text-amber-400' },
    { label: 'Blocked', value: '180', icon: XCircle, color: 'text-rose-400' },
  ];

  const categoryData = [
    { name: 'SAFE', count: 982 },
    { name: 'HATE', count: 65 },
    { name: 'SPAM', count: 120 },
    { name: 'VIOLENCE', count: 45 },
    { name: 'ADULT', count: 36 },
  ];

  const statusData = [
    { name: 'APPROVED', value: 982, color: '#34d399' },
    { name: 'REVIEW', value: 86, color: '#fbbf24' },
    { name: 'BLOCKED', value: 180, color: '#fb7185' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Admin Dashboard</h1>
        <p className="text-slate-400">Platform analytics and moderation metrics.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <GlassContainer key={idx} className="flex items-center gap-4 hover:-translate-y-1 transition-transform duration-300">
            <div className={`p-3 rounded-xl bg-dark-900 border border-slate-700 ${stat.color}`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div>
              <div className="text-sm text-slate-400 font-medium">{stat.label}</div>
              <div className="text-2xl font-bold text-white">{stat.value}</div>
            </div>
          </GlassContainer>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassContainer className="lg:col-span-2">
          <h3 className="text-lg font-semibold text-white mb-6">Requests by Category</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData}>
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{fill: '#1e293b'}} 
                  contentStyle={{backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px'}}
                />
                <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassContainer>

        <GlassContainer>
          <h3 className="text-lg font-semibold text-white mb-6">Status Distribution</h3>
          <div className="h-72 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px'}}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 mt-2">
            {statusData.map(status => (
              <div key={status.name} className="flex items-center gap-2 text-xs text-slate-400">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: status.color }}></span>
                {status.name}
              </div>
            ))}
          </div>
        </GlassContainer>
      </div>
    </div>
  );
};

export default AdminDashboard;
