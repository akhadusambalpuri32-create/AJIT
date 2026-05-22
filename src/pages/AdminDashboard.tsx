import React from 'react';
import { useAuth } from '@/src/hooks/useAuth';
import { subscribeToLeads, updateLeadStatus } from '@/src/services/leadService';
import { subscribeToUsers, updateUserRole } from '@/src/services/userService';
import { Lead, LeadStatus, UserProfile } from '@/src/types';
import { 
  Users, CheckCircle, Clock, Package, 
  ChevronRight, Phone, MapPin, 
  ArrowUpRight, BarChart3, TrendingUp,
  Filter, Download, LayoutDashboard, Database,
  UserCheck, ShieldCheck, Mail, Calendar
} from 'lucide-react';
import { formatCurrency, cn } from '@/src/lib/utils';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, Cell 
} from 'recharts';

type TabType = 'overview' | 'leads' | 'users';

export default function AdminDashboard() {
  const { user, profile, isAdmin } = useAuth();
  const [activeTab, setActiveTab] = React.useState<TabType>('overview');
  const [leads, setLeads] = React.useState<Lead[]>([]);
  const [users, setUsers] = React.useState<UserProfile[]>([]);

  React.useEffect(() => {
    if (user && isAdmin) {
      const unsubscribeLeads = subscribeToLeads(user.uid, true, (data) => {
        setLeads(data);
      });
      const unsubscribeUsers = subscribeToUsers((data) => {
        setUsers(data);
      });
      return () => {
        unsubscribeLeads();
        unsubscribeUsers();
      };
    }
  }, [user, isAdmin]);

  if (!isAdmin) {
    return (
      <div className="pt-32 px-8 text-center">
        <div className="max-w-md mx-auto p-12 bg-red-50 rounded-2xl border border-red-100">
          <h2 className="text-2xl font-bold text-red-900 mb-4">Access Denied</h2>
          <p className="text-red-700 font-medium">Only authorized personnel can access the Admin Dashboard.</p>
        </div>
      </div>
    );
  }

  // Analytics Data
  const leadsByStatus = [
    { name: 'New', count: leads.filter(l => l.status === 'New').length, color: '#2563EB' },
    { name: 'Contacted', count: leads.filter(l => l.status === 'Contacted').length, color: '#EAB308' },
    { name: 'Site Survey', count: leads.filter(l => l.status === 'Site Survey Done').length, color: '#9333EA' },
    { name: 'Installed', count: leads.filter(l => l.status === 'Installed').length, color: '#22C55E' },
  ];

  const [searchTerm, setSearchTerm] = React.useState('');
  const [statusFilter, setStatusFilter] = React.useState<LeadStatus | 'All'>('All');
  const [sourceFilter, setSourceFilter] = React.useState<'All' | 'Website' | 'Direct' | 'Referral'>('All');
  const [dateRange, setDateRange] = React.useState({ start: '', end: '' });

  const filteredLeads = leads.filter(lead => {
    const matchesSearch = lead.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         (lead.email?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
                         lead.phone.includes(searchTerm);
    const matchesStatus = statusFilter === 'All' || lead.status === statusFilter;
    const matchesSource = sourceFilter === 'All' || lead.source === sourceFilter;
    
    let matchesDate = true;
    if (lead.createdAt) {
      const leadDate = new Date(lead.createdAt?.seconds ? lead.createdAt.seconds * 1000 : lead.createdAt);
      if (dateRange.start) {
        const start = new Date(dateRange.start);
        start.setHours(0, 0, 0, 0);
        if (leadDate < start) matchesDate = false;
      }
      if (dateRange.end) {
        const end = new Date(dateRange.end);
        end.setHours(23, 59, 59, 999);
        if (leadDate > end) matchesDate = false;
      }
    }

    return matchesSearch && matchesStatus && matchesSource && matchesDate;
  });

  const totalRevenuePotential = leads.reduce((acc, lead) => {
    // Rough estimation: Bill * 12 * 5 (Solar typically covers 5 years bill equivalent as upfront cost or similar logic)
    // Or just a flat estimate based on 1kW units if bill > 0
    const billNum = parseInt(lead.monthlyBill.replace(/[^0-9]/g, '')) || 0;
    return acc + (billNum * 50); // Just a placeholder multiplier for scale
  }, 0);

  const stats = [
    { label: 'Total Projects', value: leads.length, icon: Package, color: 'blue' },
    { label: 'Active Users', value: users.length, icon: Users, color: 'indigo' },
    { label: 'Potential LTV', value: `₹${(totalRevenuePotential / 100000).toFixed(2)}L`, icon: TrendingUp, color: 'green' },
    { label: 'New Inquiries', value: leads.filter(l => l.status === 'New').length, icon: Clock, color: 'yellow' },
  ];

  return (
    <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4 border-b border-slate-100">
        <div className="space-y-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2 py-0.5 bg-accent-green/10 text-accent-green text-[10px] font-black uppercase tracking-widest rounded-md border border-accent-green/20">Operational Control</span>
            <span className="w-1.5 h-1.5 rounded-full bg-accent-green animate-pulse"></span>
          </div>
          <h1 className="text-4xl font-black text-primary-blue tracking-tighter uppercase leading-none">
            NEX<span className="text-accent-green">CORE</span> Hub
          </h1>
          <p className="text-slate-500 font-medium tracking-tight">Advanced management interface for Odisha Solar Operations.</p>
        </div>
        
        <div className="flex bg-slate-100 p-1 rounded-2xl border border-slate-200">
          <button 
            onClick={() => setActiveTab('overview')}
            className={cn(
              "px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all flex items-center gap-2",
              activeTab === 'overview' ? "bg-white text-primary-blue shadow-sm" : "text-slate-500 hover:text-primary-blue"
            )}
          >
            <LayoutDashboard className="w-3.5 h-3.5" /> Overview
          </button>
          <button 
            onClick={() => setActiveTab('leads')}
            className={cn(
              "px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all flex items-center gap-2",
              activeTab === 'leads' ? "bg-white text-primary-blue shadow-sm" : "text-slate-500 hover:text-primary-blue"
            )}
          >
            <Database className="w-3.5 h-3.5" /> Bookings
          </button>
          <button 
            onClick={() => setActiveTab('users')}
            className={cn(
              "px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all flex items-center gap-2",
              activeTab === 'users' ? "bg-white text-primary-blue shadow-sm" : "text-slate-500 hover:text-primary-blue"
            )}
          >
            <UserCheck className="w-3.5 h-3.5" /> Users
          </button>
        </div>
      </header>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="glass-card p-8 rounded-[2rem] border border-slate-200/50 group hover:-translate-y-1 transition-all duration-300">
                <div className="flex justify-between items-start mb-6">
                  <div className={cn(
                    "p-4 rounded-2xl transition-all",
                    stat.color === 'blue' && "bg-blue-50 text-blue-600",
                    stat.color === 'indigo' && "bg-indigo-50 text-indigo-600",
                    stat.color === 'yellow' && "bg-yellow-50 text-yellow-600",
                    stat.color === 'green' && "bg-green-50 text-green-600"
                  )}>
                    <stat.icon className="w-6 h-6" />
                  </div>
                </div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">{stat.label}</p>
                <p className="text-3xl font-black text-primary-blue tracking-tighter leading-none">{stat.value}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Chart 1: Leads Distribution */}
            <div className="lg:col-span-2 glass-card p-8 rounded-[2.5rem] border border-slate-200/50">
              <div className="flex items-center justify-between mb-8">
                <h3 className="font-black text-primary-blue uppercase tracking-tight text-sm">Pipeline Velocity</h3>
                <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  <BarChart3 className="w-3.5 h-3.5" /> Distribution
                </div>
              </div>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={leadsByStatus}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis 
                      dataKey="name" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900 }} 
                      dy={10}
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900 }} 
                    />
                    <Tooltip 
                      cursor={{ fill: 'transparent' }} 
                      contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '12px', fontWeight: 900, textTransform: 'uppercase' }}
                    />
                    <Bar dataKey="count" radius={[8, 8, 8, 8]} barSize={40}>
                      {leadsByStatus.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Quick Actions / Recent Activity Placeholder */}
            <div className="glass-card p-8 rounded-[2.5rem] border border-slate-200/50 flex flex-col">
              <h3 className="font-black text-primary-blue uppercase tracking-tight text-sm mb-6">Inbound Feed</h3>
              <div className="flex-1 space-y-6">
                {leads.slice(0, 5).map((lead) => (
                  <div key={lead.id} className="flex gap-4 group">
                    <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center shrink-0 border border-slate-100 group-hover:bg-primary-blue group-hover:text-white transition-all">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div className="space-y-0.5">
                      <p className="text-xs font-black text-slate-800 uppercase tracking-tight line-clamp-1">{lead.name}</p>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                        {lead.status === 'New' ? 'Joined Pipeline' : `Moved to ${lead.status}`}
                      </p>
                    </div>
                  </div>
                ))}
                {leads.length === 0 && (
                  <div className="flex-1 flex flex-col items-center justify-center text-slate-300 gap-2">
                    <BarChart3 className="w-8 h-8 opacity-20" />
                    <p className="text-[10px] font-black uppercase tracking-widest italic">Stable queue</p>
                  </div>
                )}
              </div>
              <button 
                onClick={() => setActiveTab('leads')}
                className="mt-8 w-full py-4 bg-primary-blue text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-blue-700 transition-all shadow-lg"
              >
                Inspect Pipeline
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Leads Tab (Bookings) */}
      {activeTab === 'leads' && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          {/* Controls */}
          <div className="flex flex-col gap-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <input 
                  type="text" 
                  placeholder="Search Client ID, Email, or Phone..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4.5 text-xs font-bold placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-blue/20 transition-all"
                />
              </div>
              <div className="flex gap-4">
                <select 
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as LeadStatus | 'All')}
                  className="bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4.5 text-[10px] font-black uppercase tracking-widest focus:outline-none focus:ring-2 focus:ring-primary-blue/20 transition-all cursor-pointer"
                >
                  <option value="All">All Stages</option>
                  <option value="New">Pending</option>
                  <option value="Contacted">Outreach</option>
                  <option value="Site Survey Done">Analysis</option>
                  <option value="Installed">Operational</option>
                </select>
                <select 
                  value={sourceFilter}
                  onChange={(e) => setSourceFilter(e.target.value as any)}
                  className="bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4.5 text-[10px] font-black uppercase tracking-widest focus:outline-none focus:ring-2 focus:ring-primary-blue/20 transition-all cursor-pointer"
                >
                  <option value="All">All Sources</option>
                  <option value="Website">Website</option>
                  <option value="Direct">Direct</option>
                  <option value="Referral">Referral</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-6 p-6 bg-slate-50 rounded-[2rem] border border-slate-200">
              <div className="flex items-center gap-4 flex-1 w-full">
                <div className="flex flex-col gap-1 flex-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Start Date</label>
                  <input 
                    type="date"
                    value={dateRange.start}
                    onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
                    className="bg-white border border-slate-200 rounded-xl px-4 py-3 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-primary-blue/20 transition-all"
                  />
                </div>
                <div className="pt-5 text-slate-300 font-black">—</div>
                <div className="flex flex-col gap-1 flex-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">End Date</label>
                  <input 
                    type="date"
                    value={dateRange.end}
                    onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
                    className="bg-white border border-slate-200 rounded-xl px-4 py-3 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-primary-blue/20 transition-all"
                  />
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setDateRange({ start: '', end: '' })}
                  className="text-[10px] font-black text-slate-500 uppercase tracking-widest hover:text-red-500 transition-colors"
                >
                  Reset Dates
                </button>
                <div className="w-px h-10 bg-slate-200 mx-2 hidden md:block"></div>
                <button className="bg-primary-blue text-white rounded-2xl px-8 py-4.5 text-[10px] font-black uppercase tracking-[0.2em] hover:bg-blue-700 transition-all shadow-lg flex items-center gap-2">
                  <Download className="w-4 h-4" /> Export
                </button>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-[2.5rem] border border-slate-200/50 overflow-hidden shadow-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50/50 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                    <th className="px-10 py-6 border-b border-slate-100">Applicant / Identity</th>
                    <th className="px-10 py-6 border-b border-slate-100">Contact Route</th>
                    <th className="px-10 py-6 border-b border-slate-100">Installation Target</th>
                    <th className="px-10 py-6 border-b border-slate-100">Stage</th>
                    <th className="px-10 py-6 border-b border-slate-100 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredLeads.map((lead) => (
                    <tr key={lead.id} className="hover:bg-slate-50/30 transition-colors group">
                      <td className="px-10 py-8">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-2xl bg-primary-blue/5 border border-primary-blue/10 flex items-center justify-center font-black text-xs text-primary-blue">
                            {lead.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                          </div>
                          <div>
                            <p className="font-black text-slate-800 tracking-tight">{lead.name}</p>
                            <p className="text-[10px] font-bold text-slate-400 font-mono tracking-tighter uppercase whitespace-nowrap">USER_{lead.userId?.slice(-6)}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-10 py-8">
                        <div className="space-y-1.5 min-w-[200px]">
                          <div className="flex items-center gap-2 text-xs text-slate-600 font-bold">
                            <Mail className="w-3.5 h-3.5 text-slate-300" />
                            {lead.email || 'No email provided'}
                          </div>
                          <div className="flex items-center gap-2 text-xs text-slate-600 font-bold">
                            <Phone className="w-3.5 h-3.5 text-slate-300" />
                            {lead.phone}
                          </div>
                        </div>
                      </td>
                      <td className="px-10 py-8">
                        <div className="flex items-start gap-3 text-xs text-slate-600 font-bold max-w-[250px]">
                          <MapPin className="w-4 h-4 text-slate-300 shrink-0 mt-0.5" />
                          <span className="line-clamp-2 hover:text-primary-blue cursor-default transition-colors">{lead.address}</span>
                        </div>
                      </td>
                      <td className="px-10 py-8">
                        <select
                          value={lead.status}
                          onChange={(e) => updateLeadStatus(lead.id!, e.target.value as LeadStatus)}
                          className={cn(
                            "text-[10px] font-black uppercase tracking-widest px-4 py-2.5 rounded-xl border-none outline-none transition-all shadow-sm ring-1 ring-inset",
                            lead.status === 'New' && "bg-blue-50 text-blue-700 ring-blue-100",
                            lead.status === 'Contacted' && "bg-yellow-50 text-yellow-700 ring-yellow-100",
                            lead.status === 'Site Survey Done' && "bg-purple-50 text-purple-700 ring-purple-100",
                            lead.status === 'Installed' && "bg-accent-green/10 text-accent-green ring-accent-green/20"
                          )}
                        >
                          <option value="New">Pending</option>
                          <option value="Contacted">Outreach</option>
                          <option value="Site Survey Done">Analysis</option>
                          <option value="Installed">Operational</option>
                        </select>
                      </td>
                      <td className="px-10 py-8 text-right font-mono text-[10px] font-bold text-slate-400">
                        {lead.monthlyBill}
                      </td>
                    </tr>
                  ))}
                  {filteredLeads.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-10 py-32 text-center text-slate-300">
                        <BarChart3 className="w-16 h-16 mx-auto mb-4 opacity-10" />
                        <p className="text-[10px] font-black uppercase tracking-[0.3em]">No results found</p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Users Tab */}
      {activeTab === 'users' && (
        <div className="glass-card rounded-[2.5rem] border border-slate-200/50 overflow-hidden shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="px-10 py-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
            <div>
              <h3 className="font-black text-primary-blue uppercase tracking-tight text-sm">Account Registry</h3>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">{users.length} registered accounts</p>
            </div>
            <button className="text-[10px] font-black text-primary-blue bg-white border border-slate-200 px-4 py-2 rounded-xl hover:bg-slate-50 transition-all flex items-center gap-2 uppercase tracking-widest shadow-sm">
              <ShieldCheck className="w-3.5 h-3.5" /> IAM Policies
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                  <th className="px-10 py-6 border-b border-slate-100">User Identity</th>
                  <th className="px-10 py-6 border-b border-slate-100">Credentials</th>
                  <th className="px-10 py-6 border-b border-slate-100">Privileges</th>
                  <th className="px-10 py-6 border-b border-slate-100">Onboarding</th>
                  <th className="px-10 py-6 border-b border-slate-100 text-right">Activity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {users.map((account) => (
                  <tr key={account.uid} className="hover:bg-slate-50/30 transition-colors group">
                    <td className="px-10 py-8">
                      <div className="flex items-center gap-4">
                        <div className={cn(
                          "w-12 h-12 rounded-full flex items-center justify-center font-black text-xs transition-all",
                          account.role === 'admin' ? "bg-accent-green/10 text-accent-green" : "bg-slate-100 text-slate-400"
                        )}>
                          {account.role === 'admin' ? <ShieldCheck className="w-5 h-5" /> : account.email?.[0].toUpperCase()}
                        </div>
                        <div>
                          <p className="font-black text-slate-800 tracking-tight">{account.email?.split('@')[0]}</p>
                          <p className="text-[10px] font-bold text-slate-400 font-mono tracking-tighter uppercase">UID_{account.uid.slice(-8)}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-10 py-8">
                      <div className="flex items-center gap-2 text-xs text-slate-600 font-bold">
                        <Mail className="w-4 h-4 text-slate-300" />
                        {account.email}
                      </div>
                    </td>
                    <td className="px-10 py-8">
                      <select
                        value={account.role}
                        onChange={(e) => updateUserRole(account.uid, e.target.value as 'admin' | 'user')}
                        className={cn(
                          "text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg border shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-primary-blue/20",
                          account.role === 'admin' 
                            ? "bg-accent-green/5 text-accent-green border-accent-green/10" 
                            : "bg-slate-50 text-slate-500 border-slate-100"
                        )}
                      >
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                      </select>
                    </td>
                    <td className="px-10 py-8">
                      <div className="flex items-center gap-2 text-xs text-slate-500 font-bold">
                        <Calendar className="w-4 h-4 text-slate-300" />
                        {account.createdAt ? new Date(account.createdAt?.seconds ? account.createdAt.seconds * 1000 : account.createdAt).toLocaleDateString() : 'N/A'}
                      </div>
                    </td>
                    <td className="px-10 py-8 text-right">
                      <button className="text-[10px] font-black text-slate-400 hover:text-primary-blue transition-all uppercase tracking-[0.2em] flex items-center gap-2 ml-auto shadow-none">
                        Logs <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
