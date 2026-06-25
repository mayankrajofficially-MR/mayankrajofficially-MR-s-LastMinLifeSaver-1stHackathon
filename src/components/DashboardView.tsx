import React, { useState } from 'react';
import { Task } from '../types';

interface DashboardViewProps {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  onNavigateToTab: (tab: 'dashboard' | 'calendar' | 'assistant' | 'analytics') => void;
  onShowRescueNotification: (msg: string) => void;
}

export default function DashboardView({
  tasks,
  setTasks,
  onNavigateToTab,
  onShowRescueNotification,
}: DashboardViewProps) {
  const [recommendationAccepted, setRecommendationAccepted] = useState(false);
  const [activeTaskStarted, setActiveTaskStarted] = useState<string | null>(null);

  // Filter tasks for bento grid metrics
  const urgentCount = tasks.filter((t) => t.priority === 'urgent' && !t.completed).length;
  const incompleteCount = tasks.filter((t) => !t.completed).length;
  const completedCount = tasks.filter((t) => t.completed).length;
  const totalCount = tasks.length;
  const velocityPercentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  // Toggle task completeness
  const handleToggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === id) {
          const updatedState = !t.completed;
          if (updatedState && t.priority === 'urgent') {
            onShowRescueNotification(`Task "${t.title}" completed! Deadline pressure relieved.`);
          }
          return { ...t, completed: updatedState };
        }
        return t;
      })
    );
  };

  // Get the single highest priority incomplete task as the "AI Magic Pick"
  const getMagicPick = (): Task | undefined => {
    const incomplete = tasks.filter((t) => !t.completed);
    if (incomplete.length === 0) return undefined;
    // Sort by score descending
    return [...incomplete].sort((a, b) => b.score - a.score)[0];
  };

  const magicPick = getMagicPick();

  // Predefined default categories
  const defaultCategories: Task['category'][] = ['Study', 'Work', 'Personal'];
  // Deduplicate categories to support any dynamic/custom categories
  const allCategories = Array.from(new Set([...tasks.map((t) => t.category), ...defaultCategories]));
  
  const categoryStats = allCategories.map((cat) => {
    const catTasks = tasks.filter((t) => t.category === cat);
    const total = catTasks.length;
    const completed = catTasks.filter((t) => t.completed).length;
    const ratio = total > 0 ? Math.round((completed / total) * 100) : 0;
    
    // Design tokens for categories
    let color = '#8083ff'; // default indigo
    let bgLight = 'bg-[#8083ff]/10';
    let borderLight = 'border-[#8083ff]/20';
    let textColor = 'text-[#8083ff]';
    let textOnLight = 'text-primary';
    let icon = 'folder';
    
    if (cat === 'Study') {
      color = '#8083ff';
      bgLight = 'bg-[#8083ff]/10';
      borderLight = 'border-[#8083ff]/20';
      textColor = 'text-[#8083ff]';
      textOnLight = 'text-primary';
      icon = 'school';
    } else if (cat === 'Work') {
      color = '#3b82f6';
      bgLight = 'bg-[#3b82f6]/10';
      borderLight = 'border-[#3b82f6]/20';
      textColor = 'text-[#3b82f6]';
      textOnLight = 'text-[#60a5fa]';
      icon = 'business_center';
    } else if (cat === 'Personal') {
      color = '#10b981';
      bgLight = 'bg-[#10b981]/10';
      borderLight = 'border-[#10b981]/20';
      textColor = 'text-[#10b981]';
      textOnLight = 'text-[#34d399]';
      icon = 'person';
    }
    
    return {
      name: cat,
      total,
      completed,
      pending: total - completed,
      ratio,
      color,
      bgLight,
      borderLight,
      textColor,
      textOnLight,
      icon,
    };
  });

  // Helper colors for score backgrounds
  const getScoreColor = (priority: Task['priority']) => {
    switch (priority) {
      case 'urgent':
        return 'bg-[#ff5451]/15 text-[#ffb4ab] border-[#ff5451]/30';
      case 'high':
        return 'bg-[#facc15]/15 text-[#fef08a] border-[#facc15]/30';
      case 'can-postpone':
        return 'bg-[#3b82f6]/15 text-[#bfdbfe] border-[#3b82f6]/30';
    }
  };

  const getPriorityBadgeStyle = (priority: Task['priority']) => {
    switch (priority) {
      case 'urgent':
        return 'bg-[#ff5451]/20 text-[#ffb4ab] border-[#ff5451]/30';
      case 'high':
        return 'bg-[#facc15]/20 text-[#facc15] border-[#facc15]/30';
      case 'can-postpone':
        return 'bg-[#3b82f6]/20 text-[#60a5fa] border-[#3b82f6]/30';
    }
  };

  return (
    <div className="space-y-6">
      {/* Dashboard Summary Widget */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Total Tasks Card */}
        <div className="glass-card p-5 rounded-3xl border border-white/5 relative overflow-hidden group hover:bg-white/[0.03] hover:scale-[1.01] transition-all duration-300">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[#3b82f6]/5 blur-[40px] -mr-12 -mt-12 rounded-full"></div>
          <div className="flex justify-between items-start">
            <div>
              <p className="text-on-surface-variant text-[10px] font-mono font-bold uppercase tracking-widest mb-1 opacity-70">
                Total Workload
              </p>
              <h3 className="text-3xl font-display font-extrabold text-white">
                {totalCount}
              </h3>
            </div>
            <div className="w-10 h-10 rounded-2xl bg-[#3b82f6]/10 border border-[#3b82f6]/20 flex items-center justify-center text-[#60a5fa]">
              <span className="material-symbols-outlined text-xl">assignment</span>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <span className="flex items-center gap-0.5 text-xs font-semibold text-[#3b82f6] bg-[#3b82f6]/15 px-2 py-0.5 rounded-full">
              <span className="material-symbols-outlined text-[14px]">trending_up</span>
              Stable
            </span>
            <span className="text-xs text-on-surface-variant/60">workload managed</span>
          </div>
        </div>

        {/* Completion Rate Card */}
        <div className="glass-card p-5 rounded-3xl border border-white/5 relative overflow-hidden group hover:bg-white/[0.03] hover:scale-[1.01] transition-all duration-300">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[#10b981]/5 blur-[40px] -mr-12 -mt-12 rounded-full"></div>
          <div className="flex justify-between items-start">
            <div>
              <p className="text-on-surface-variant text-[10px] font-mono font-bold uppercase tracking-widest mb-1 opacity-70">
                Completion Rate
              </p>
              <h3 className="text-3xl font-display font-extrabold text-white">
                {velocityPercentage}%
              </h3>
            </div>
            <div className="w-10 h-10 rounded-2xl bg-[#10b981]/10 border border-[#10b981]/20 flex items-center justify-center text-[#34d399]">
              <span className="material-symbols-outlined text-xl">task_alt</span>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <span className="flex items-center gap-0.5 text-xs font-semibold text-[#10b981] bg-[#10b981]/15 px-2 py-0.5 rounded-full">
              <span className="material-symbols-outlined text-[14px]">trending_up</span>
              +{velocityPercentage > 0 ? Math.min(15, Math.max(2, Math.round(velocityPercentage / 8))) : 0}%
            </span>
            <span className="text-xs text-on-surface-variant/60">increase today</span>
          </div>
        </div>

        {/* Active Urgent Tasks Card */}
        <div className="glass-card p-5 rounded-3xl border border-white/5 relative overflow-hidden group hover:bg-white/[0.03] hover:scale-[1.01] transition-all duration-300">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[#ff5451]/5 blur-[40px] -mr-12 -mt-12 rounded-full"></div>
          <div className="flex justify-between items-start">
            <div>
              <p className="text-on-surface-variant text-[10px] font-mono font-bold uppercase tracking-widest mb-1 opacity-70">
                Active Urgent Tasks
              </p>
              <h3 className="text-3xl font-display font-extrabold text-white">
                {urgentCount}
              </h3>
            </div>
            <div className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-all duration-300 ${
              urgentCount > 0 
                ? 'bg-[#ff5451]/20 border border-[#ff5451]/30 text-[#ffb4ab] animate-pulse' 
                : 'bg-white/5 border border-white/10 text-white/40'
            }`}>
              <span className="material-symbols-outlined text-xl">priority_high</span>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2">
            {urgentCount > 0 ? (
              <>
                <span className="flex items-center gap-0.5 text-xs font-semibold text-[#ff5451] bg-[#ff5451]/15 px-2 py-0.5 rounded-full animate-pulse">
                  <span className="material-symbols-outlined text-[14px]">warning</span>
                  High Pressure
                </span>
                <span className="text-xs text-on-surface-variant/60">needs immediate focus</span>
              </>
            ) : (
              <>
                <span className="flex items-center gap-0.5 text-xs font-semibold text-[#10b981] bg-[#10b981]/15 px-2 py-0.5 rounded-full">
                  <span className="material-symbols-outlined text-[14px]">check_circle</span>
                  All clear
                </span>
                <span className="text-xs text-on-surface-variant/60">no urgent tasks pending</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Deadline Rescue Mode Banner */}
      <div className="flex items-center gap-4 p-4 rounded-xl bg-[#ff5451]/15 border border-[#ff5451]/30 text-[#ffb4ab] backdrop-blur-md pulse-urgent shadow-lg">
        <span className="material-symbols-outlined text-xl animate-bounce" style={{ fontVariationSettings: "'FILL' 1" }}>
          warning
        </span>
        <div className="flex-1">
          <p className="font-display text-xs font-extrabold uppercase tracking-widest leading-none">
            Deadline Rescue Mode Active
          </p>
          <p className="font-sans text-sm mt-1 text-[#ffdae2] font-semibold opacity-90">
            Calculus Quiz deadline is in 4 hours. Strategic sequence activated.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Left Column (Daily Brief & Priority Queue) */}
        <section className="col-span-12 xl:col-span-8 space-y-6">
          {/* AI Daily Brief Bento Box */}
          <div className="glass-card p-6 rounded-3xl relative overflow-hidden shadow-2xl border border-white/5">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#8083ff]/10 blur-[85px] -mr-32 -mt-32 rounded-full"></div>
            
            <h2 className="font-display text-lg font-bold mb-5 flex items-center gap-2 text-on-surface">
              <span className="material-symbols-outlined text-primary text-xl animate-pulse">
                auto_awesome
              </span>
              Your AI Daily Brief
            </h2>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="glass-card-light p-4 rounded-2xl border-l-4 border-[#ff5451]">
                <p className="text-on-surface-variant text-[10px] font-mono font-bold uppercase tracking-widest mb-1">
                  IMMEDIATE FOCUS
                </p>
                <p className="text-xl font-display font-extrabold text-[#ffb4ab] flex items-center gap-1.5">
                  🔥 {urgentCount} urgent
                </p>
              </div>

              <div className="glass-card-light p-4 rounded-2xl border-l-4 border-[#8083ff]">
                <p className="text-on-surface-variant text-[10px] font-mono font-bold uppercase tracking-widest mb-1">
                  TODAY'S LOAD
                </p>
                <p className="text-xl font-display font-extrabold text-primary flex items-center gap-1.5">
                  📚 {incompleteCount} tasks
                </p>
              </div>

              <div className="glass-card-light p-4 rounded-2xl border-l-4 border-[#adc6ff]">
                <p className="text-on-surface-variant text-[10px] font-mono font-bold uppercase tracking-widest mb-1">
                  AVAILABLE TIME
                </p>
                <p className="text-xl font-display font-extrabold text-secondary flex items-center gap-1.5">
                  ⏳ 5 hours
                </p>
              </div>
            </div>

            {/* AI Actionable Recommendation */}
            <div className="p-4 rounded-2xl bg-[#8083ff]/5 border border-[#8083ff]/15 flex flex-col md:flex-row items-start md:items-center gap-4">
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#8083ff] to-[#494bd6] flex items-center justify-center text-white shrink-0 shadow-md shadow-[#8083ff]/20">
                <span className="material-symbols-outlined text-lg">lightbulb</span>
              </div>
              <div className="flex-1">
                <p className="font-display text-xs font-bold text-on-surface-variant">
                  AI Recommendation
                </p>
                <p className="text-sm font-semibold text-primary mt-0.5 leading-relaxed">
                  "Start your Calculus problems now to beat the peak evening energy slump and secure your grade."
                </p>
              </div>
              <button
                onClick={() => setRecommendationAccepted(true)}
                className={`w-full md:w-auto px-6 py-2 rounded-full font-bold text-xs font-display tracking-widest uppercase transition-all duration-300 shadow-md ${
                  recommendationAccepted
                    ? 'bg-[#10b981]/20 text-[#10b981] border border-[#10b981]/30 cursor-default'
                    : 'bg-white text-black hover:bg-white/90 active:scale-95 cursor-pointer'
                }`}
              >
                {recommendationAccepted ? '✓ Accepted' : 'Accept'}
              </button>
            </div>
          </div>

          {/* Category Breakdown Card */}
          <div className="glass-card p-6 rounded-3xl relative overflow-hidden shadow-2xl border border-white/5">
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#8083ff]/5 blur-[65px] -mr-24 -mt-24 rounded-full"></div>
            
            <h2 className="font-display text-lg font-bold mb-5 flex items-center gap-2 text-on-surface">
              <span className="material-symbols-outlined text-primary text-xl">
                donut_large
              </span>
              Category Progress
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {categoryStats.map((cat) => {
                const strokeDasharray = 113;
                const strokeDashoffset = strokeDasharray - (strokeDasharray * cat.ratio) / 100;

                return (
                  <div
                    key={cat.name}
                    className="glass-card-light p-4 rounded-2xl border border-white/5 flex items-center justify-between hover:bg-white/[0.04] transition-all duration-300"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <div className={`w-7 h-7 rounded-lg ${cat.bgLight} ${cat.borderLight} flex items-center justify-center ${cat.textColor}`}>
                          <span className="material-symbols-outlined text-sm">{cat.icon}</span>
                        </div>
                        <p className="font-display text-sm font-bold text-white">
                          {cat.name}
                        </p>
                      </div>
                      <div className="space-y-0.5">
                        <p className="text-on-surface-variant text-[11px] font-semibold">
                          {cat.completed} of {cat.total} completed
                        </p>
                        <p className="text-[10px] text-on-surface-variant/60 font-mono">
                          {cat.pending} pending
                        </p>
                      </div>
                    </div>

                    {/* Circular Indicator */}
                    <div className="relative w-12 h-12 flex items-center justify-center">
                      <svg className="w-full h-full transform -rotate-90">
                        {/* Track */}
                        <circle
                          cx="24"
                          cy="24"
                          r="18"
                          fill="transparent"
                          stroke="rgba(255, 255, 255, 0.04)"
                          strokeWidth="3.5"
                        />
                        {/* Progress */}
                        <circle
                          cx="24"
                          cy="24"
                          r="18"
                          fill="transparent"
                          stroke={cat.color}
                          strokeWidth="4"
                          strokeDasharray={strokeDasharray}
                          strokeDashoffset={strokeDashoffset}
                          strokeLinecap="round"
                          className="transition-all duration-1000 ease-out"
                        />
                      </svg>
                      <div className="absolute flex flex-col items-center">
                        <span className="text-[10px] font-mono font-bold text-white">
                          {cat.ratio}%
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Prioritized Queue List */}
          <div className="glass-card p-6 rounded-3xl shadow-2xl border border-white/5">
            <div className="flex justify-between items-center mb-5">
              <h2 className="font-display text-lg font-bold">Prioritized Queue</h2>
              <button
                onClick={() => onNavigateToTab('calendar')}
                className="text-primary text-xs font-bold flex items-center gap-1 hover:underline cursor-pointer font-display tracking-wide"
              >
                View Full Calendar 
                <span className="material-symbols-outlined text-xs">arrow_forward</span>
              </button>
            </div>

            {/* Tasks render */}
            <div className="space-y-3">
              {tasks.length === 0 ? (
                <div className="text-center py-10 text-on-surface-variant text-sm">
                  No tasks left! You're completely rescued. 🌟
                </div>
              ) : (
                tasks.map((task) => (
                  <div
                    key={task.id}
                    onClick={() => handleToggleTask(task.id)}
                    className={`group flex items-center gap-4 p-4 rounded-2xl glass-card-light hover:bg-white/[0.06] hover:scale-[1.015] transition-all duration-300 cursor-pointer border-l-4 ${
                      task.priority === 'urgent'
                        ? 'border-l-[#ff5451] hover:shadow-[0_0_15px_rgba(255,84,81,0.12)]'
                        : task.priority === 'high'
                        ? 'border-l-[#facc15] hover:shadow-[0_0_15px_rgba(250,204,21,0.12)]'
                        : 'border-l-[#3b82f6] hover:shadow-[0_0_15px_rgba(59,130,246,0.12)]'
                    } ${task.completed ? 'opacity-40 line-through' : ''}`}
                  >
                    {/* Urgency Rank Score */}
                    <div
                      className={`flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center border ${getScoreColor(
                        task.priority
                      )}`}
                    >
                      <span className="font-mono font-bold text-sm">{task.score}</span>
                    </div>

                    {/* Task details */}
                    <div className="flex-grow min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 className="font-display text-sm font-semibold truncate text-on-surface max-w-[200px] md:max-w-md">
                          {task.title}
                        </h3>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[9px] font-mono font-extrabold uppercase tracking-wider border ${getPriorityBadgeStyle(
                            task.priority
                          )}`}
                        >
                          {task.priority === 'urgent'
                            ? '🔥 Urgent + Important'
                            : task.priority === 'high'
                            ? '⚠️ High Priority'
                            : '💤 Can Postpone'}
                        </span>
                      </div>
                      <p className="text-on-surface-variant text-xs flex items-center gap-2">
                        <span>Time needed: {task.estimatedTime}</span>
                        <span className="opacity-40">•</span>
                        <span>{task.dueText}</span>
                      </p>
                    </div>

                    {/* Dynamic state toggling */}
                    <div className="flex items-center">
                      <button
                        className={`p-1.5 rounded-full transition-all hover:scale-110 cursor-pointer ${
                          task.completed
                            ? 'text-[#10b981]'
                            : 'text-on-surface-variant hover:text-white'
                        }`}
                        title={task.completed ? 'Mark incomplete' : 'Complete task'}
                      >
                        <span className="material-symbols-outlined text-xl">
                          {task.completed ? 'check_circle' : 'radio_button_unchecked'}
                        </span>
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </section>

        {/* Right Column (AI Magic Pick & Daily Velocity ring) */}
        <aside className="col-span-12 xl:col-span-4 space-y-6">
          {/* AI Magic Pick Widget */}
          <div className="glass-card p-6 rounded-3xl border border-[#8083ff]/20 shadow-xl relative overflow-hidden group">
            <div className="absolute -inset-x-20 -top-20 w-80 h-80 bg-[#8083ff]/10 blur-[90px] rounded-full pointer-events-none group-hover:scale-110 transition-transform duration-700"></div>
            
            <p className="text-[#8083ff] font-mono font-bold text-[10px] uppercase tracking-widest mb-4">
              ✨ AI MAGIC PICK
            </p>

            {magicPick ? (
              <>
                <h3 className="font-display text-lg font-bold text-on-surface leading-snug">
                  {magicPick.title}
                </h3>
                
                <div className="flex items-center gap-2 text-on-surface-variant text-xs mt-2 mb-5">
                  <span className="material-symbols-outlined text-sm text-[#8083ff]">
                    schedule
                  </span>
                  <span>{magicPick.estimatedTime} Needed</span>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5 mb-5 text-xs text-on-surface-variant italic leading-relaxed">
                  "Reason: Highest priority & fits your available window before energy level dip."
                </div>

                <button
                  onClick={() => {
                    setActiveTaskStarted(activeTaskStarted === magicPick.id ? null : magicPick.id);
                    if (activeTaskStarted !== magicPick.id) {
                      onShowRescueNotification(`Focus sprint started for: "${magicPick.title}"`);
                    }
                  }}
                  className={`w-full py-3 rounded-xl font-display font-bold text-sm tracking-widest uppercase transition-all duration-300 shadow-md ${
                    activeTaskStarted === magicPick.id
                      ? 'bg-[#10b981]/20 text-[#10b981] border border-[#10b981]/30 hover:bg-[#10b981]/30 cursor-pointer'
                      : 'primary-gradient text-white hover:shadow-lg hover:shadow-[#8083ff]/20 hover:scale-[1.01] active:scale-95 cursor-pointer'
                  }`}
                >
                  {activeTaskStarted === magicPick.id ? 'Sprint Active (Stop)' : 'Start Now'}
                </button>
              </>
            ) : (
              <div className="py-12 text-center text-on-surface-variant text-xs font-semibold">
                All tasks finished! You're in the green state. 🟢
              </div>
            )}
          </div>

          {/* Daily Velocity circular Ring indicator */}
          <div className="glass-card p-6 rounded-3xl shadow-xl border border-white/5 text-center">
            <h3 className="font-display text-sm font-bold text-on-surface mb-6 text-left">
              Daily Velocity
            </h3>

            {/* Custom SVG Circular Ring */}
            <div className="relative w-36 h-36 mx-auto mb-6 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                {/* Background Track */}
                <circle
                  cx="72"
                  cy="72"
                  r="62"
                  fill="transparent"
                  stroke="rgba(255, 255, 255, 0.04)"
                  strokeWidth="6"
                />
                {/* Colored Progress bar */}
                <circle
                  cx="72"
                  cy="72"
                  r="62"
                  fill="transparent"
                  stroke="url(#velocityGradient)"
                  strokeWidth="8"
                  strokeDasharray="390"
                  strokeDashoffset={390 - (390 * velocityPercentage) / 100}
                  strokeLinecap="round"
                  className="transition-all duration-1000 ease-out"
                />
                <defs>
                  <linearGradient id="velocityGradient" x1="0%" x2="100%" y1="0%" y2="0%">
                    <stop offset="0%" stopColor="#8083ff" />
                    <stop offset="100%" stopColor="#494bd6" />
                  </linearGradient>
                </defs>
              </svg>
              
              {/* Inner details */}
              <div className="absolute flex flex-col items-center">
                <span className="font-display text-2xl font-extrabold text-on-surface">
                  {velocityPercentage}%
                </span>
                <span className="text-[9px] font-mono tracking-widest text-on-surface-variant uppercase font-bold">
                  COMPLETED
                </span>
              </div>
            </div>

            {/* Summary details below */}
            <div className="space-y-3 text-left">
              <div className="flex justify-between text-xs font-bold font-sans">
                <span className="text-on-surface-variant">Tasks Finished</span>
                <span className="text-on-surface">
                  {completedCount}/{totalCount}
                </span>
              </div>
              
              {/* Bar track */}
              <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#8083ff] rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${velocityPercentage}%` }}
                ></div>
              </div>
            </div>
          </div>

          {/* Upcoming deadlines list */}
          <div className="glass-card p-6 rounded-3xl shadow-xl border border-white/5">
            <h3 className="font-display text-sm font-bold text-on-surface mb-4">
              Upcoming Deadlines
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary border border-secondary/20">
                  <span className="material-symbols-outlined text-lg">code</span>
                </div>
                <div>
                  <p className="text-xs font-bold text-on-surface">Lab Submission</p>
                  <p className="text-[10px] text-on-surface-variant uppercase tracking-wider font-mono font-bold mt-0.5">
                    TOMORROW, 10:00 AM
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-tertiary/10 flex items-center justify-center text-tertiary border border-tertiary/20">
                  <span className="material-symbols-outlined text-lg">group</span>
                </div>
                <div>
                  <p className="text-xs font-bold text-on-surface">DBMS Team Sync</p>
                  <p className="text-[10px] text-on-surface-variant uppercase tracking-wider font-mono font-bold mt-0.5">
                    WED, 2:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Floating Action Button for AI chat shortcut */}
      <button
        onClick={() => onNavigateToTab('assistant')}
        className="fixed bottom-8 right-8 w-14 h-14 rounded-full primary-gradient text-white shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-50 group cursor-pointer"
        title="Ask AI Assistant"
      >
        <span className="material-symbols-outlined text-2xl group-hover:rotate-12 transition-transform">
          chat_bubble
        </span>
        <div className="absolute -top-12 right-0 bg-[#2d3449] text-white px-4 py-2 rounded-xl text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-white/10 font-sans shadow-lg font-semibold">
          Ask AI Assistant
        </div>
      </button>
    </div>
  );
}
