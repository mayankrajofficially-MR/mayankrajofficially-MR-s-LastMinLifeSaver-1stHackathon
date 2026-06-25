import { useState, useEffect } from 'react';

interface CalendarViewProps {
  onShowRescueNotification: (msg: string) => void;
}

export default function CalendarView({ onShowRescueNotification }: CalendarViewProps) {
  const [viewType, setViewType] = useState<'month' | 'week' | 'day'>('week');
  const [timerLeft, setTimerLeft] = useState({ min: 24, sec: 12 });
  const [checkpoint1, setCheckpoint1] = useState(true);
  const [checkpoint2, setCheckpoint2] = useState(false);
  const [checkpoint3, setCheckpoint3] = useState(false);

  // Timer countdown simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setTimerLeft((prev) => {
        if (prev.sec === 0) {
          if (prev.min === 0) {
            clearInterval(interval);
            return prev;
          }
          return { min: prev.min - 1, sec: 59 };
        }
        return { ...prev, sec: prev.sec - 1 };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleDragMock = (title: string) => {
    onShowRescueNotification(`Recalibrating 'Rescue Mode' schedule for "${title}"...`);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      {/* Left Calendar Section */}
      <section className="flex-1 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-display text-xl font-bold text-on-surface">October 2023</h3>
            <p className="text-on-surface-variant text-xs font-semibold">3 tasks scheduled for today</p>
          </div>
          
          <div className="flex gap-2 bg-[#171f33]/80 rounded-xl p-1 border border-white/10 select-none">
            <button
              onClick={() => setViewType('month')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all duration-300 cursor-pointer ${
                viewType === 'month' ? 'bg-[#8083ff] text-white shadow' : 'text-on-surface-variant hover:text-white'
              }`}
            >
              Month
            </button>
            <button
              onClick={() => setViewType('week')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all duration-300 cursor-pointer ${
                viewType === 'week' ? 'bg-[#8083ff] text-white shadow' : 'text-on-surface-variant hover:text-white'
              }`}
            >
              Week
            </button>
            <button
              onClick={() => setViewType('day')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all duration-300 cursor-pointer ${
                viewType === 'day' ? 'bg-[#8083ff] text-white shadow' : 'text-on-surface-variant hover:text-white'
              }`}
            >
              Day
            </button>
          </div>
        </div>

        {/* Calendar Weekly Grid */}
        <div className="glass-panel rounded-3xl p-6 shadow-2xl border border-white/5">
          {/* Header Row */}
          <div className="grid grid-cols-7 gap-4 text-center mb-6 border-b border-white/10 pb-4 select-none">
            <span className="text-on-surface-variant text-xs font-mono font-bold tracking-wider">MON 23</span>
            <span className="text-on-surface-variant text-xs font-mono font-bold tracking-wider">TUE 24</span>
            <span className="text-primary font-bold text-xs font-mono tracking-wider flex flex-col items-center gap-0.5">
              WED 25
              <span className="w-1.5 h-1.5 bg-[#ff5451] rounded-full animate-ping"></span>
            </span>
            <span className="text-on-surface-variant text-xs font-mono font-bold tracking-wider">THU 26</span>
            <span className="text-on-surface-variant text-xs font-mono font-bold tracking-wider">FRI 27</span>
            <span className="text-on-surface-variant text-xs font-mono font-bold tracking-wider">SAT 28</span>
            <span className="text-on-surface-variant text-xs font-mono font-bold tracking-wider">SUN 29</span>
          </div>

          {/* Daily Schedule Blocks */}
          <div className="grid grid-cols-7 gap-4 min-h-[440px]">
            {/* Monday */}
            <div className="space-y-4">
              <div
                draggable
                onDragStart={() => handleDragMock('Draft Proposal')}
                className="p-3 bg-white/[0.03] rounded-xl border-l-4 border-[#8083ff]/40 cursor-grab active:cursor-grabbing hover:bg-white/[0.06] transition-all duration-300 border border-white/5"
              >
                <p className="text-xs font-bold text-on-surface truncate">Draft Proposal</p>
                <p className="text-[10px] font-mono mt-1 text-on-surface-variant font-bold">
                  09:00 - 11:30
                </p>
              </div>
            </div>

            {/* Tuesday */}
            <div className="space-y-4">
              <div
                draggable
                onDragStart={() => handleDragMock('Team Sync')}
                className="p-3 bg-white/[0.03] rounded-xl border-l-4 border-[#adc6ff]/40 cursor-grab active:cursor-grabbing hover:bg-white/[0.06] transition-all duration-300 border border-white/5"
              >
                <p className="text-xs font-bold text-on-surface truncate">Team Sync</p>
                <p className="text-[10px] font-mono mt-1 text-on-surface-variant font-bold">
                  10:00 - 11:00
                </p>
              </div>
            </div>

            {/* Wednesday (Today - Highlighted) */}
            <div className="space-y-4 relative bg-[#8083ff]/5 rounded-2xl p-2 -m-2 border border-[#8083ff]/15">
              <div
                draggable
                onDragStart={() => handleDragMock('Project Alpha')}
                className="p-3 bg-gradient-to-br from-[#8083ff]/20 to-[#8083ff]/10 rounded-xl border-l-4 border-[#8083ff] cursor-grab active:cursor-grabbing hover:brightness-110 transition-all border border-white/5 shadow"
              >
                <p className="text-xs font-bold text-on-surface truncate">Project Alpha</p>
                <p className="text-[10px] font-mono mt-1 text-[#c0c1ff] font-bold">
                  13:00 - 15:30
                </p>
              </div>

              {/* Rescue alert task */}
              <div
                draggable
                onDragStart={() => handleDragMock('Rescue: Calc Quiz')}
                className="p-3 bg-[#ff5451]/15 rounded-xl border-l-4 border-[#ff5451] cursor-grab active:cursor-grabbing hover:brightness-110 transition-all border border-[#ff5451]/20 pulse-urgent shadow-lg shadow-[#ff5451]/10"
              >
                <div className="flex items-center justify-between gap-1 mb-1">
                  <p className="text-xs font-extrabold text-on-surface truncate">Rescue: Calc Quiz</p>
                  <span className="material-symbols-outlined text-xs text-[#ff5451] font-bold">
                    priority_high
                  </span>
                </div>
                <p className="text-[10px] font-mono text-[#ffb4ab] font-bold">
                  18:00 - 20:30
                </p>
              </div>

              {/* Floating ping dot */}
              <div className="absolute -top-1.5 -right-1.5">
                <span className="flex h-3 w-3 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff5451] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-[#ff5451]"></span>
                </span>
              </div>
            </div>

            {/* Thursday */}
            <div className="space-y-4">
              <div
                draggable
                onDragStart={() => handleDragMock('Gym Session')}
                className="p-3 bg-white/[0.03] rounded-xl border-l-4 border-[#ffb3ad]/40 cursor-grab active:cursor-grabbing hover:bg-white/[0.06] transition-all duration-300 border border-white/5 opacity-50"
              >
                <p className="text-xs font-bold text-on-surface truncate">Gym Session</p>
                <p className="text-[10px] font-mono mt-1 text-on-surface-variant font-bold">
                  07:00 - 08:00
                </p>
              </div>
            </div>

            {/* Friday */}
            <div className="space-y-4">
              <div
                draggable
                onDragStart={() => handleDragMock('Sarah Call')}
                className="p-3 bg-white/[0.01] rounded-xl border-l-4 border-[#8083ff]/20 border-dashed border cursor-grab active:cursor-grabbing hover:bg-white/[0.04] transition-all duration-300 opacity-60"
              >
                <p className="text-xs font-semibold text-on-surface-variant truncate italic">
                  Tentative: Sarah Call
                </p>
              </div>
            </div>

            {/* Saturday */}
            <div></div>

            {/* Sunday */}
            <div></div>
          </div>
        </div>

        {/* Tip drag notice */}
        <div className="flex gap-4 items-center p-4 rounded-2xl border border-dashed border-white/10 bg-white/[0.03] text-on-surface-variant select-none">
          <span className="material-symbols-outlined text-lg animate-pulse">drag_indicator</span>
          <p className="text-xs italic font-medium">
            Tip: Drag any calendar block to reschedule. The AI system will automatically recalibrate your 'Rescue Mode' velocity.
          </p>
        </div>
      </section>

      {/* Rescue Mode Sidebar Right */}
      <aside className="w-full lg:w-96 p-6 bg-[#131b2e]/30 backdrop-blur-3xl border border-white/10 rounded-3xl flex flex-col gap-6 shadow-2xl">
        {/* Header alert indicator */}
        <div className="flex items-center gap-3 select-none">
          <div className="w-10 h-10 rounded-full bg-[#ff5451]/10 flex items-center justify-center text-[#ff5451] border border-[#ff5451]/20">
            <span className="material-symbols-outlined text-lg font-bold">emergency</span>
          </div>
          <div>
            <h4 className="font-display text-sm font-extrabold text-[#ffb4ab] uppercase tracking-wider">
              Rescue Mode
            </h4>
            <p className="text-xs text-on-surface-variant font-medium">Active for: Calculus Quiz</p>
          </div>
        </div>

        {/* Current Sprint Box */}
        <div className="glass-panel rounded-2xl overflow-hidden shadow-lg">
          <div className="p-4 bg-white/[0.03] border-b border-white/5 flex items-center justify-between select-none">
            <span className="text-[10px] font-mono font-extrabold text-[#ffb3ad] uppercase tracking-widest">
              CURRENT SPRINT
            </span>
            <div className="flex items-center gap-1.5 text-[#ffb3ad]">
              <span className="material-symbols-outlined text-sm font-bold animate-pulse">timer</span>
              <span className="text-xs font-mono font-bold">
                {String(timerLeft.min).padStart(2, '0')}:{String(timerLeft.sec).padStart(2, '0')}
              </span>
            </div>
          </div>

          <div className="p-6 text-center">
            {/* Custom SVG ring progress */}
            <div className="relative w-28 h-28 mx-auto mb-4 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="56" cy="56" r="48" fill="transparent" stroke="rgba(255, 255, 255, 0.04)" strokeWidth="4" />
                <circle
                  cx="56"
                  cy="56"
                  r="48"
                  fill="transparent"
                  stroke="#ffb3ad"
                  strokeWidth="5"
                  strokeDasharray="301.6"
                  strokeDashoffset={301.6 - (301.6 * 60) / 100}
                  strokeLinecap="round"
                  className="transition-all duration-1000 ease-out"
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="font-display text-xl font-extrabold text-[#ffb3ad]">60%</span>
              </div>
            </div>

            <p className="font-display text-base font-bold text-on-surface leading-snug">
              Solve Questions
            </p>
            <p className="text-xs text-on-surface-variant mt-1">
              Target: 15/25 problems complete
            </p>
          </div>
        </div>

        {/* Vertical Timeline */}
        <div className="flex-grow space-y-0 relative pl-8 ml-2 mt-2">
          {/* Timeline trace */}
          <div className="absolute left-0 top-2 bottom-2 w-[1px] bg-white/10"></div>

          {/* Item 1 (Done) */}
          <div className="relative pb-8 group">
            <div className="absolute -left-10 top-1 w-4 h-4 rounded-full bg-emerald-500 border-4 border-[#0b1326] flex items-center justify-center shadow">
              <span className="material-symbols-outlined text-[8px] text-white font-bold">check</span>
            </div>
            <div className="opacity-40">
              <p className="text-[10px] font-mono font-bold text-on-surface-variant uppercase tracking-wider">
                6:00 PM
              </p>
              <p className="text-sm text-on-surface font-semibold line-through">
                Read Chapter 1 & 2
              </p>
            </div>
          </div>

          {/* Item 2 (Active NOW) */}
          <div className="relative pb-8">
            <div className="absolute -left-10 top-1.5 w-4 h-4 rounded-full bg-[#ffb3ad] border-4 border-[#0b1326] urgent-pulse shadow"></div>
            <div className="bg-white/[0.04] p-4 rounded-2xl border border-[#ffb3ad]/20 active-glow">
              <div className="flex justify-between items-start gap-2">
                <div>
                  <p className="text-[10px] font-mono font-bold text-[#ffb3ad] uppercase tracking-wider">
                    7:00 PM
                  </p>
                  <p className="text-sm font-bold text-on-surface">Solve Questions</p>
                </div>
                <span className="bg-[#ffb3ad]/20 text-[#ffb3ad] px-2 py-0.5 rounded text-[8px] font-mono font-extrabold uppercase tracking-widest">
                  NOW
                </span>
              </div>

              {/* Checkboxes Checklist */}
              <div className="mt-3 space-y-2 select-none">
                <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-on-surface-variant hover:text-white">
                  <input
                    type="checkbox"
                    checked={checkpoint1}
                    onChange={(e) => {
                      setCheckpoint1(e.target.checked);
                      if (e.target.checked) onShowRescueNotification('Checkpoint "Integration by parts" done!');
                    }}
                    className="rounded border-white/10 bg-[#171f33]/60 text-[#ffb3ad] focus:ring-0 focus:ring-offset-0 w-3.5 h-3.5"
                  />
                  <span className={checkpoint1 ? 'line-through opacity-50' : ''}>Integration by parts</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-on-surface-variant hover:text-white">
                  <input
                    type="checkbox"
                    checked={checkpoint2}
                    onChange={(e) => {
                      setCheckpoint2(e.target.checked);
                      if (e.target.checked) onShowRescueNotification('Checkpoint "Partial fractions" done!');
                    }}
                    className="rounded border-white/10 bg-[#171f33]/60 text-[#ffb3ad] focus:ring-0 focus:ring-offset-0 w-3.5 h-3.5"
                  />
                  <span className={checkpoint2 ? 'line-through opacity-50' : ''}>Partial fractions</span>
                </label>
              </div>
            </div>
          </div>

          {/* Item 3 (Future) */}
          <div className="relative pb-8">
            <div className="absolute -left-10 top-1 w-4 h-4 rounded-full bg-white/10 border-4 border-[#0b1326] shadow"></div>
            <div>
              <p className="text-[10px] font-mono font-bold text-on-surface-variant uppercase tracking-wider">
                8:00 PM
              </p>
              <p className="text-sm font-bold text-on-surface">Final Revision</p>
              <p className="text-xs text-on-surface-variant mt-0.5 font-medium">Review formula sheet</p>
            </div>
          </div>

          {/* Item 4 (Deadline!) */}
          <div className="relative">
            <div className="absolute -left-10 top-1 w-4 h-4 rounded-full bg-[#ff5451] border-4 border-[#0b1326] shadow"></div>
            <div>
              <p className="text-[10px] font-mono font-bold text-[#ff5451] uppercase tracking-wider">
                9:00 PM
              </p>
              <p className="text-sm font-extrabold text-on-surface flex items-center gap-1.5">
                QUIZ DEADLINE <span className="animate-bounce">🚀</span>
              </p>
            </div>
          </div>
        </div>

        {/* Coach tip and adjust action */}
        <div className="mt-auto pt-4 border-t border-white/5 space-y-3">
          <p className="text-xs text-on-surface-variant font-medium leading-relaxed italic text-center">
            AI: "You're 8 minutes ahead of schedule. Keep this pace to earn a 10min break at 8:15."
          </p>
          <button
            onClick={() => onShowRescueNotification('Adjusting Calculus strategic timeline and sprint buffer...')}
            className="w-full py-3 bg-[#2d3449]/45 hover:bg-[#2d3449]/70 rounded-xl text-xs font-bold text-on-surface border border-white/5 transition-all cursor-pointer font-display tracking-widest uppercase"
          >
            Adjust Strategy
          </button>
        </div>
      </aside>
    </div>
  );
}
