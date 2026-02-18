
import React from 'react';
import { User, Category } from '../types';
import { Button } from './Button';

interface DashboardProps {
  user: User;
  onSelectTrack: (cat: Category) => void;
  onLogout: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ user, onSelectTrack, onLogout }) => {
  const averageScore = user.history.length > 0 
    ? Math.round(user.history.reduce((acc, curr) => acc + (curr.score / curr.total), 0) / user.history.length * 100)
    : 0;

  const tracks = [
    { cat: Category.JAVASCRIPT, icon: 'fab fa-js', color: 'from-yellow-400 to-orange-500', desc: 'JS Fundamentals' },
    { cat: Category.REACT, icon: 'fab fa-react', color: 'from-blue-400 to-cyan-500', desc: 'Hooks & Architecture' },
    { cat: Category.ANGULAR, icon: 'fab fa-angular', color: 'from-red-500 to-pink-600', desc: 'RxJS & Dependency Injection' },
    { cat: Category.HTML, icon: 'fab fa-html5', color: 'from-orange-500 to-red-600', desc: 'Semantics & Web APIs' },
    { cat: Category.CSS, icon: 'fab fa-css3-alt', color: 'from-blue-500 to-indigo-600', desc: 'Layouts & Animation' }
  ];

  return (
    <div className="max-w-6xl mx-auto p-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-2xl font-bold border-4 border-white/10 shadow-xl">
            {user.fullName.charAt(0)}
          </div>
          <div>
            <h1 className="text-4xl font-bold mb-1">Hello, <span className="text-blue-400">{user.fullName}</span></h1>
            <div className="flex items-center gap-3">
              <span className="text-slate-400 text-sm font-medium">{user.designation}</span>
              <span className="w-1 h-1 bg-slate-600 rounded-full"></span>
              <span className="text-slate-500 text-xs font-mono">@{user.username}</span>
            </div>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm" onClick={onLogout}>
            <i className="fas fa-sign-out-alt mr-2"></i> Logout
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="glass-panel p-6 rounded-2xl border border-white/5 shadow-lg group hover:border-blue-500/30 transition-all">
          <div className="text-slate-500 text-xs mb-1 uppercase tracking-widest font-bold">Total Assessments</div>
          <div className="text-3xl font-bold group-hover:text-blue-400 transition-colors">{user.history.length}</div>
        </div>
        <div className="glass-panel p-6 rounded-2xl border border-white/5 shadow-lg group hover:border-emerald-500/30 transition-all">
          <div className="text-slate-500 text-xs mb-1 uppercase tracking-widest font-bold">Global Proficiency</div>
          <div className="text-3xl font-bold text-emerald-400 group-hover:scale-105 transition-transform origin-left">{averageScore}%</div>
        </div>
        <div className="glass-panel p-6 rounded-2xl border border-white/5 shadow-lg group hover:border-purple-500/30 transition-all">
          <div className="text-slate-500 text-xs mb-1 uppercase tracking-widest font-bold">Primary Skill</div>
          <div className="text-3xl font-bold text-purple-400 truncate">{user.history[0]?.category || 'None Yet'}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Available Assessments</h2>
            <span className="text-slate-500 text-xs uppercase tracking-tighter">Level: Professional</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {tracks.map(item => (
              <button
                key={item.cat}
                onClick={() => onSelectTrack(item.cat)}
                className="glass-panel p-6 rounded-2xl text-left hover:bg-white/5 transition-all group border border-white/5 hover:border-blue-500/50 shadow-md"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-xl shadow-lg group-hover:rotate-6 transition-transform`}>
                    <i className={`${item.icon} text-white`}></i>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg group-hover:text-blue-300 transition-colors">{item.cat}</h3>
                    <p className="text-slate-400 text-[10px] uppercase tracking-wide">{item.desc}</p>
                  </div>
                  <i className="fas fa-arrow-right ml-auto text-slate-800 group-hover:text-blue-400 group-hover:translate-x-1 transition-all"></i>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-6">History Log</h2>
          <div className="glass-panel rounded-2xl overflow-hidden border border-white/5 shadow-xl">
            {user.history.length === 0 ? (
              <div className="p-12 text-center">
                <i className="fas fa-history text-slate-700 text-3xl mb-4"></i>
                <p className="text-slate-500 text-sm italic">No assessment history found.</p>
              </div>
            ) : (
              <div className="divide-y divide-white/5">
                {user.history.slice(0, 8).map(attempt => (
                  <div key={attempt.id} className="p-4 flex justify-between items-center hover:bg-white/5 transition-colors cursor-default">
                    <div>
                      <div className="font-bold text-sm text-slate-200">{attempt.category}</div>
                      <div className="text-[10px] text-slate-500 uppercase font-mono">{new Date(attempt.date).toLocaleDateString()}</div>
                    </div>
                    <div className="flex flex-col items-end">
                      <div className="text-sm font-mono font-bold text-blue-400">
                        {attempt.score}/{attempt.total}
                      </div>
                      <div className="w-16 h-1 bg-slate-800 rounded-full mt-1 overflow-hidden">
                        <div 
                          className="h-full bg-blue-500" 
                          style={{ width: `${(attempt.score / attempt.total) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
