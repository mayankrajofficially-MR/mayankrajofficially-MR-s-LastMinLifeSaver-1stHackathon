import { Task } from '../types';

interface SidebarProps {
  currentTab: 'dashboard' | 'calendar' | 'assistant' | 'analytics';
  setCurrentTab: (tab: 'dashboard' | 'calendar' | 'assistant' | 'analytics') => void;
  onNewTaskClick: () => void;
  userName: string;
}

export default function Sidebar({
  currentTab,
  setCurrentTab,
  onNewTaskClick,
  userName,
}: SidebarProps) {
  const tabs = [
    { id: 'dashboard' as const, label: 'Dashboard', icon: 'dashboard' },
    { id: 'calendar' as const, label: 'Calendar', icon: 'calendar_today' },
    { id: 'assistant' as const, label: 'AI Assistant', icon: 'smart_toy' },
    { id: 'analytics' as const, label: 'Analytics', icon: 'analytics' },
  ];

  return (
    <aside className="w-64 fixed left-0 top-0 h-screen bg-[#171f33]/40 backdrop-blur-3xl border-r border-white/10 flex flex-col py-6 px-4 z-50 select-none">
      {/* Branding Logo */}
      <div className="mb-10 px-2 cursor-pointer" onClick={() => window.location.reload()}>
        <h1 className="font-display text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-[#c0c1ff] to-[#adc6ff] leading-tight">
          Saver
        </h1>
        <p className="font-sans text-xs font-medium text-on-surface-variant opacity-70 tracking-wider">
          AI PRODUCTIVITY
        </p>
      </div>

      {/* Navigation Tab Links */}
      <nav className="flex-1 space-y-2">
        {tabs.map((tab) => {
          const isActive = currentTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setCurrentTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 font-sans text-sm font-semibold group cursor-pointer ${
                isActive
                  ? 'text-primary border-r-2 border-[#8083ff] bg-[#8083ff]/10'
                  : 'text-on-surface-variant hover:bg-white/5 hover:text-white'
              }`}
            >
              <span
                className={`material-symbols-outlined text-xl transition-transform group-hover:scale-110 ${
                  isActive ? 'text-[#8083ff]' : ''
                }`}
                style={{ fontVariationSettings: isActive ? "'FILL' 1" : undefined }}
              >
                {tab.icon}
              </span>
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Trigger & Profile Block */}
      <div className="mt-auto space-y-6">
        <button
          onClick={onNewTaskClick}
          className="w-full primary-gradient text-white font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-[#8083ff]/20 hover:scale-[1.02] active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer group"
        >
          <span className="material-symbols-outlined text-lg font-bold group-hover:rotate-90 transition-transform duration-300">
            add
          </span>
          <span className="font-display text-sm tracking-wide">New Task</span>
        </button>

        {/* User Card */}
        <div className="flex items-center gap-3 p-3 glass-card-light rounded-2xl border border-white/5">
          <img
            className="w-10 h-10 rounded-full border-2 border-[#8083ff]/30 object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCS_KqG2fUqVTP-wRTLfl3I_7FkMoGEVVadtYTJ57uer_oYgwa3o93C-nFXKHzwTjicw5MaxP13YkRayHDY3QXEstEzT97htBefLuA_i467yIqq7e9_xXGrQL3m6B1jNHe8mwBtTaGwgSg4mRZDiOfYHoeicc9foSEynOe4gbq3zbFDazbb6Gd3x4PXtDAQWJm3vyIaPPnSBGYAoaGvNwkH2-HtPsdLRAF9YVUr-stVErP9L0pShwXSGw"
            alt="Alex Rivera Portrait"
            referrerPolicy="no-referrer"
          />
          <div className="overflow-hidden">
            <p className="font-display text-sm font-bold truncate text-on-surface">
              {userName}
            </p>
            <p className="text-[10px] font-mono tracking-widest text-[#8083ff] uppercase font-bold">
              PRO ACCOUNT
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
