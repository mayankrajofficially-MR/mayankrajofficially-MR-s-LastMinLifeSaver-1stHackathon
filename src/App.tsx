import React, { useState, useEffect } from 'react';
import { Task } from './types';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import LandingView from './components/LandingView';
import DashboardView from './components/DashboardView';
import CalendarView from './components/CalendarView';
import AnalyticsView from './components/AnalyticsView';
import AssistantView from './components/AssistantView';
import SplineBackground from './components/SplineBackground';

export default function App() {
  const [view, setView] = useState<'landing' | 'app'>('landing');
  const [currentTab, setCurrentTab] = useState<'dashboard' | 'calendar' | 'assistant' | 'analytics'>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [notification, setNotification] = useState<string | null>(null);
  
  // Real task management state
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: 'task-1',
      title: 'DBMS Assignment',
      score: 98,
      priority: 'urgent',
      estimatedTime: '45 min',
      dueText: 'Due in 4 hours',
      completed: false,
      category: 'Study',
    },
    {
      id: 'task-2',
      title: 'DSA Practice',
      score: 82,
      priority: 'high',
      estimatedTime: '1.5 hours',
      dueText: 'Due tomorrow',
      completed: false,
      category: 'Study',
    },
    {
      id: 'task-3',
      title: 'Email Replies',
      score: 45,
      priority: 'can-postpone',
      estimatedTime: '15 min',
      dueText: 'Social task',
      completed: false,
      category: 'Work',
    },
  ]);

  // Modal for new task creation
  const [isNewTaskModalOpen, setIsNewTaskModalOpen] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState<Task['priority']>('high');
  const [newTaskDuration, setNewTaskDuration] = useState('30 min');
  const [newTaskCategory, setNewTaskCategory] = useState<Task['category']>('Study');

  // Trigger floating notifications
  const triggerNotification = (msg: string) => {
    setNotification(msg);
    const timer = setTimeout(() => {
      setNotification(null);
    }, 4000);
    return () => clearTimeout(timer);
  };

  // Create new task handler
  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    // Calculate simulated strategic priority score
    let baseScore = 40;
    if (newTaskPriority === 'urgent') baseScore = 95;
    else if (newTaskPriority === 'high') baseScore = 78;
    const offset = Math.floor(Math.random() * 8);

    const newTask: Task = {
      id: `task-${Date.now()}`,
      title: newTaskTitle,
      score: baseScore + offset,
      priority: newTaskPriority,
      estimatedTime: newTaskDuration,
      dueText: newTaskPriority === 'urgent' ? 'Immediate deadline' : 'Upcoming schedule',
      completed: false,
      category: newTaskCategory,
    };

    setTasks((prev) => [newTask, ...prev]);
    setIsNewTaskModalOpen(false);
    setNewTaskTitle('');
    triggerNotification(`Task "${newTask.title}" added to prioritised AI sequence.`);
  };

  // Filter tasks on search query
  const filteredTasks = tasks.filter((t) =>
    t.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getHeaderTitle = () => {
    switch (currentTab) {
      case 'dashboard':
        return 'Last Minute Life Saver';
      case 'calendar':
        return 'Calendar & Rescue sequences';
      case 'assistant':
        return 'AI Cognitive Assistant';
      case 'analytics':
        return 'Velocity & Analytics';
    }
  };

  return (
    <div className="relative w-full min-h-screen text-[#dae2fd] font-sans">
      {/* LANDING SCREEN */}
      {view === 'landing' && (
        <LandingView onEnterApp={() => setView('app')} />
      )}

      {/* DASHBOARD WORKSPACE */}
      {view === 'app' && (
        <div className="min-h-screen relative flex">
          {/* Consistent interactive particles background on all pages */}
          <SplineBackground type="dashboard" />

          {/* Left Navigation rail */}
          <Sidebar
            currentTab={currentTab}
            setCurrentTab={setCurrentTab}
            userName="Alex Rivera"
            onNewTaskClick={() => setIsNewTaskModalOpen(true)}
          />

          {/* Core viewport container */}
          <div className="flex-1 ml-64 min-h-screen flex flex-col relative z-10 bg-[#0b1326]/20">
            {/* Top Bar controller */}
            <Header
              title={getHeaderTitle()}
              currentTab={currentTab}
              onSearch={(q) => setSearchQuery(q)}
              onWhatShouldIDo={() => {
                const pendingUrgent = tasks.find((t) => t.priority === 'urgent' && !t.completed);
                if (pendingUrgent) {
                  triggerNotification(`AI Recommended Action: Execute "${pendingUrgent.title}" immediately to relieve deadline pressure.`);
                } else {
                  triggerNotification('AI: All urgent tasks completed. Refuel your energy levels, or do some light reading!');
                }
              }}
            />

            {/* Dynamic View frame */}
            <main className="flex-1 pt-24 px-8 pb-8 overflow-y-auto">
              <div className="max-w-7xl mx-auto w-full">
                {currentTab === 'dashboard' && (
                  <DashboardView
                    tasks={filteredTasks}
                    setTasks={setTasks}
                    onNavigateToTab={(tab) => setCurrentTab(tab)}
                    onShowRescueNotification={triggerNotification}
                  />
                )}

                {currentTab === 'calendar' && (
                  <CalendarView onShowRescueNotification={triggerNotification} />
                )}

                {currentTab === 'analytics' && (
                  <AnalyticsView onShowRescueNotification={triggerNotification} />
                )}

                {currentTab === 'assistant' && (
                  <AssistantView onShowRescueNotification={triggerNotification} />
                )}
              </div>
            </main>
          </div>
        </div>
      )}

      {/* Floating Global Notifications / Toast alerts */}
      {notification && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#171f33]/90 backdrop-blur-md border border-[#8083ff]/30 text-white py-3 px-6 rounded-2xl shadow-2xl flex items-center gap-3 font-sans text-xs font-bold font-semibold animate-in slide-in-from-bottom-2 fade-in max-w-sm text-center">
          <span className="material-symbols-outlined text-primary text-sm font-extrabold animate-bounce">
            auto_awesome
          </span>
          <span>{notification}</span>
        </div>
      )}

      {/* Real Task Creation Modal Popup */}
      {isNewTaskModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-200">
          <div className="w-full max-w-md bg-[#131b2e] border border-white/10 rounded-3xl p-6 shadow-2xl text-left animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center mb-5">
              <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">add_task</span>
                Create New Task
              </h3>
              <button
                onClick={() => setIsNewTaskModalOpen(false)}
                className="text-on-surface-variant hover:text-white p-1 rounded-full hover:bg-white/5 transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg">close</span>
              </button>
            </div>

            <form onSubmit={handleCreateTask} className="space-y-4 font-sans text-sm">
              <div className="space-y-1">
                <label className="text-xs font-bold text-on-surface-variant">TASK TITLE</label>
                <input
                  type="text"
                  required
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  placeholder="e.g., Study calculus formulas"
                  className="w-full bg-[#171f33] border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:ring-1 focus:ring-primary focus:border-primary text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-on-surface-variant">PRIORITY</label>
                  <select
                    value={newTaskPriority}
                    onChange={(e) => setNewTaskPriority(e.target.value as Task['priority'])}
                    className="w-full bg-[#171f33] border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:ring-1 focus:ring-primary focus:border-primary text-sm cursor-pointer"
                  >
                    <option value="urgent">🔥 Urgent</option>
                    <option value="high">⚠️ High</option>
                    <option value="can-postpone">Postpone</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-on-surface-variant">DURATION</label>
                  <input
                    type="text"
                    required
                    value={newTaskDuration}
                    onChange={(e) => setNewTaskDuration(e.target.value)}
                    placeholder="e.g., 45 min"
                    className="w-full bg-[#171f33] border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:ring-1 focus:ring-primary focus:border-primary text-sm"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-on-surface-variant">CATEGORY</label>
                <select
                  value={newTaskCategory}
                  onChange={(e) => setNewTaskCategory(e.target.value as Task['category'])}
                  className="w-full bg-[#171f33] border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:ring-1 focus:ring-primary focus:border-primary text-sm cursor-pointer"
                >
                  <option value="Study">📚 Study</option>
                  <option value="Work">💼 Work</option>
                  <option value="Personal">🏠 Personal</option>
                </select>
              </div>

              <div className="pt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsNewTaskModalOpen(false)}
                  className="flex-1 py-3 bg-white/5 hover:bg-white/10 rounded-xl font-bold text-xs font-display tracking-widest uppercase text-white cursor-pointer transition-all border border-white/5"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 primary-gradient text-white rounded-xl font-bold text-xs font-display tracking-widest uppercase cursor-pointer hover:shadow-lg hover:shadow-[#8083ff]/20 hover:scale-[1.01] active:scale-95 transition-all"
                >
                  Add Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
