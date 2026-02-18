
import React, { useState, useMemo } from 'react';
import { storageService } from '../services/storageService';
import { User, Attempt, AIHiringRecommendation } from '../types';
import { Button } from './Button';
import { getHiringRecommendation } from '../services/geminiService';

interface AdminDashboardProps {
  onLogout: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onLogout }) => {
  const allUsers = storageService.getUsers().filter(u => !u.isAdmin);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [minScore, setMinScore] = useState(0);
  const [aiRec, setAiRec] = useState<AIHiringRecommendation | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);

  const calculateAvg = (history: Attempt[]) => {
    if (history.length === 0) return 0;
    return Math.round(history.reduce((acc, curr) => acc + (curr.score / curr.total), 0) / history.length * 100);
  };

  const filteredUsers = useMemo(() => {
    return allUsers.filter(u => {
      const matchesSearch = u.fullName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            u.designation.toLowerCase().includes(searchTerm.toLowerCase());
      const avg = calculateAvg(u.history);
      return matchesSearch && avg >= minScore;
    });
  }, [allUsers, searchTerm, minScore]);

  const resetFilters = () => {
    setSearchTerm('');
    setMinScore(0);
  };

  const handleGenerateRecommendation = async (user: User) => {
    setLoadingAi(true);
    setAiRec(null);
    try {
      const rec = await getHiringRecommendation(user);
      setAiRec(rec);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingAi(false);
    }
  };

  const getVerdictColor = (verdict: string) => {
    switch (verdict) {
      case 'Strongly Recommend': return 'text-emerald-400 bg-emerald-400/10 border-emerald-500/50';
      case 'Recommend': return 'text-blue-400 bg-blue-400/10 border-blue-500/50';
      case 'Consider': return 'text-yellow-400 bg-yellow-400/10 border-yellow-500/50';
      default: return 'text-red-400 bg-red-400/10 border-red-500/50';
    }
  };

  const isFilterActive = searchTerm !== '' || minScore !== 0;

  return (
    <div className="max-w-7xl mx-auto p-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
        <div>
          <h1 className="text-4xl font-black text-white flex items-center gap-3">
            <i className="fas fa-fingerprint text-blue-500"></i>
            Hiring Command
          </h1>
          <p className="text-slate-400">Decision-ready technical profiles</p>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative">
            <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"></i>
            <input 
              type="text" 
              placeholder="Search candidate..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-slate-900 border border-slate-700 rounded-xl pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 w-48 sm:w-64"
            />
          </div>
          <select 
            className="bg-slate-900 border border-slate-700 rounded-xl px-4 py-2 text-sm text-white focus:outline-none"
            value={minScore}
            onChange={(e) => setMinScore(parseInt(e.target.value))}
          >
            <option value="0">All Scores</option>
            <option value="50">50% +</option>
            <option value="70">70% +</option>
            <option value="85">85% +</option>
          </select>
          
          {isFilterActive && (
            <button 
              onClick={resetFilters}
              className="p-2 text-slate-500 hover:text-white transition-colors flex items-center gap-1 text-xs font-bold"
              title="Reset Filters"
            >
              <i className="fas fa-undo"></i> Reset
            </button>
          )}

          <div className="h-8 w-[1px] bg-slate-800 mx-2"></div>
          
          <Button variant="outline" size="sm" onClick={onLogout}>Exit Panel</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Candidate List */}
        <div className="lg:col-span-8 space-y-4">
          <div className="glass-panel rounded-2xl overflow-hidden border border-white/10 shadow-xl overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/5 text-slate-400 text-[10px] uppercase tracking-widest border-b border-white/10">
                  <th className="px-6 py-4 font-bold">Candidate Info</th>
                  <th className="px-6 py-4 font-bold text-center">Avg %</th>
                  <th className="px-6 py-4 font-bold text-center">Integrity</th>
                  <th className="px-6 py-4 font-bold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredUsers.length === 0 ? (
                  <tr><td colSpan={4} className="p-12 text-center text-slate-500 italic">No candidates match these criteria.</td></tr>
                ) : filteredUsers.map(u => {
                  const avg = calculateAvg(u.history);
                  const totalIncidents = u.history.reduce((acc, curr) => acc + (curr.incidents || 0), 0);
                  return (
                    <tr key={u.username} className={`hover:bg-white/5 transition-colors group ${selectedUser?.username === u.username ? 'bg-blue-500/5' : ''}`}>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center text-sm font-bold border border-white/10 group-hover:border-blue-500/50 transition-colors">
                            {u.fullName.charAt(0)}
                          </div>
                          <div>
                            <div className="font-bold text-sm text-white">{u.fullName}</div>
                            <div className="text-[10px] text-slate-500 uppercase tracking-tight">{u.designation}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className={`text-sm font-bold ${avg > 80 ? 'text-emerald-400' : avg > 50 ? 'text-yellow-400' : 'text-red-400'}`}>
                          {avg}%
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        {totalIncidents > 0 ? (
                          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-red-400/10 text-red-400 text-[10px] font-bold border border-red-500/20">
                            <i className="fas fa-exclamation-triangle"></i> {totalIncidents}
                          </div>
                        ) : (
                          <span className="text-emerald-500/50 text-[10px] font-bold">CLEAR</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button 
                          onClick={() => { setSelectedUser(u); setAiRec(null); }}
                          className="px-3 py-1.5 rounded-lg bg-blue-600/10 text-blue-400 text-xs font-bold hover:bg-blue-600 hover:text-white transition-all"
                        >
                          Review Profile
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Action / Detail Side Panel */}
        <div className="lg:col-span-4 space-y-6">
          {selectedUser ? (
            <div className="space-y-6 sticky top-6">
              <div className="glass-panel rounded-3xl p-6 border border-white/10 shadow-2xl relative overflow-hidden">
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl"></div>
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h2 className="text-2xl font-bold">{selectedUser.fullName}</h2>
                    <p className="text-slate-400 text-xs">{selectedUser.email}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-slate-500 uppercase font-bold">Identity</p>
                    <p className="text-sm font-mono text-blue-400 font-bold">@{selectedUser.username}</p>
                  </div>
                </div>

                <div className="space-y-3 mb-8">
                  <Button 
                    fullWidth 
                    variant="primary" 
                    size="sm"
                    disabled={loadingAi || selectedUser.history.length === 0}
                    onClick={() => handleGenerateRecommendation(selectedUser)}
                  >
                    {loadingAi ? (
                      <><i className="fas fa-spinner fa-spin mr-2"></i> Analyzing Performance...</>
                    ) : (
                      <><i className="fas fa-robot mr-2"></i> Generate AI Hiring Report</>
                    )}
                  </Button>
                </div>

                {/* AI Recommendation Result */}
                {aiRec && (
                  <div className="space-y-4 animate-in fade-in slide-in-from-top-4 duration-500">
                    <div className={`p-4 rounded-2xl border text-center ${getVerdictColor(aiRec.verdict)}`}>
                      <div className="text-[10px] uppercase font-black opacity-60 mb-1">AI Recommendation</div>
                      <div className="text-xl font-black">{aiRec.verdict}</div>
                      <div className="mt-1 text-2xl font-black">{aiRec.technicalScore}%</div>
                    </div>
                    
                    <div>
                      <h4 className="text-xs font-bold text-slate-400 uppercase mb-2">Technical Analysis</h4>
                      <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/50 p-3 rounded-xl border border-white/5 italic">"{aiRec.analysis}"</p>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold text-slate-400 uppercase mb-2">Interview Strategy</h4>
                      <div className="flex gap-2 items-start text-xs text-emerald-400 bg-emerald-400/5 p-3 rounded-xl border border-emerald-500/20">
                        <i className="fas fa-bullseye mt-0.5"></i>
                        <span>{aiRec.interviewFocusArea}</span>
                      </div>
                    </div>
                  </div>
                )}

                {!aiRec && !loadingAi && (
                  <div className="bg-slate-900/50 rounded-2xl p-6 border border-white/5 divide-y divide-white/5 max-h-[300px] overflow-y-auto">
                    <h4 className="text-[10px] font-bold text-slate-500 uppercase mb-3">Raw Log History</h4>
                    {selectedUser.history.map(attempt => (
                      <div key={attempt.id} className="py-3 flex justify-between items-center text-xs">
                        <div>
                          <p className="font-bold text-slate-200">{attempt.category}</p>
                          <p className="text-[9px] text-slate-600 uppercase">{new Date(attempt.date).toLocaleDateString()}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-mono font-bold">{attempt.score}/{attempt.total}</p>
                          {attempt.incidents > 0 && <p className="text-red-500 text-[9px] font-bold">! {attempt.incidents} Incidents</p>}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center glass-panel rounded-3xl p-12 text-center border-dashed border-2 border-white/5 opacity-40">
              <i className="fas fa-chart-pie text-6xl text-slate-700 mb-6"></i>
              <p className="text-slate-500 max-w-xs">Select a candidate from the left to view technical history and generate AI hiring reports.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
