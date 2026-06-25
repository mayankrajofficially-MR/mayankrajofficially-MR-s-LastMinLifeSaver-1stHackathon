import { useState, useEffect, useRef } from 'react';

interface AnalyticsViewProps {
  onShowRescueNotification: (msg: string) => void;
}

export default function AnalyticsView({ onShowRescueNotification }: AnalyticsViewProps) {
  // Pomodoro states
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [timerActive, setTimerActive] = useState(false);
  const [blockDistractions, setBlockDistractions] = useState(true);

  // Trigger countdown ticks
  useEffect(() => {
    let interval: any = null;
    if (timerActive) {
      interval = setInterval(() => {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            setTimerActive(false);
            onShowRescueNotification('Focus Session Completed! Take a deep breath. 🌸');
            return 25 * 60;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [timerActive]);

  const toggleTimer = () => {
    setTimerActive(!timerActive);
    onShowRescueNotification(
      timerActive ? 'Focus session paused.' : 'Focus sprint initiated! Stay locked in. 🎯'
    );
  };

  const handleResetTimer = () => {
    setTimerActive(false);
    setSecondsLeft(25 * 60);
    onShowRescueNotification('Timer reset to 25 minutes.');
  };

  // Format time remaining
  const formatTime = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  // SVG Progress Ring calculations
  const totalDuration = 25 * 60;
  const progressRatio = secondsLeft / totalDuration;
  const dashArray = 2 * Math.PI * 120; // Radius is 120
  const dashOffset = dashArray * (1 - progressRatio);

  return (
    <div className="space-y-6">
      {/* Bento Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 select-none">
        {/* Score Card */}
        <div className="glass-card rounded-2xl p-6 flex flex-col justify-between overflow-hidden relative border border-white/5 shadow-lg">
          <div className="absolute -top-6 -right-6 w-24 h-24 bg-[#8083ff]/10 rounded-full blur-2xl"></div>
          <div>
            <p className="text-on-surface-variant text-xs font-mono font-bold uppercase tracking-widest">
              Productivity Score
            </p>
            <h3 className="text-4xl font-display font-extrabold text-primary mt-2">92</h3>
          </div>
          <div className="flex items-center text-emerald-400 gap-1 mt-4 font-sans text-xs font-semibold">
            <span className="material-symbols-outlined text-sm font-bold">trending_up</span>
            <span>8% higher than last week</span>
          </div>
        </div>

        {/* Streak Card */}
        <div className="glass-card rounded-2xl p-6 flex flex-col justify-between overflow-hidden relative border border-white/5 shadow-lg">
          <div className="absolute -top-6 -right-6 w-24 h-24 bg-tertiary/10 rounded-full blur-2xl"></div>
          <div>
            <p className="text-on-surface-variant text-xs font-mono font-bold uppercase tracking-widest">
              Current Streak
            </p>
            <h3 className="text-4xl font-display font-extrabold text-tertiary mt-2">
              12 <span className="text-sm font-sans font-medium text-on-surface-variant">Days</span>
            </h3>
          </div>
          <div className="flex items-center text-on-surface-variant gap-1.5 mt-4 font-sans text-xs font-medium">
            <span className="material-symbols-outlined text-sm">local_fire_department</span>
            <span>Personal Best: 24 Days</span>
          </div>
        </div>

        {/* Focus Time Card */}
        <div className="glass-card rounded-2xl p-6 flex flex-col justify-between overflow-hidden relative border border-white/5 shadow-lg">
          <div className="absolute -top-6 -right-6 w-24 h-24 bg-secondary/10 rounded-full blur-2xl"></div>
          <div>
            <p className="text-on-surface-variant text-xs font-mono font-bold uppercase tracking-widest">
              Focus Time
            </p>
            <h3 className="text-4xl font-display font-extrabold text-secondary mt-2">
              4.5<span className="text-sm font-sans font-medium text-on-surface-variant">h</span>
            </h3>
          </div>
          <div className="flex items-center text-on-surface-variant gap-1.5 mt-4 font-sans text-xs font-medium">
            <span className="material-symbols-outlined text-sm">schedule</span>
            <span>Today's goal: 6h</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Weekly Completion Trends chart - left column */}
        <div className="col-span-12 xl:col-span-8 glass-card rounded-3xl p-6 shadow-2xl border border-white/5 flex flex-col justify-between">
          <div className="flex justify-between items-center mb-6 select-none">
            <div>
              <h3 className="font-display text-base font-bold text-on-surface">
                Weekly Completion Trends
              </h3>
              <p className="text-xs text-on-surface-variant">Performance metrics per day</p>
            </div>
            
            <div className="flex gap-2 bg-white/[0.03] border border-white/5 rounded-full p-0.5 text-[10px]">
              <button className="bg-white/10 text-white font-bold px-3 py-1 rounded-full cursor-pointer">
                This Week
              </button>
              <button className="text-on-surface-variant font-semibold px-3 py-1 rounded-full hover:text-white transition-colors cursor-pointer">
                Last Week
              </button>
            </div>
          </div>

          {/* Interactive HTML5 Chart area */}
          <div className="h-64 w-full flex items-end gap-3 px-2 md:gap-6">
            {[
              { day: 'Mon', count: 6, percentage: 'h-[60%]' },
              { day: 'Tue', count: 4.5, percentage: 'h-[45%]' },
              { day: 'Wed', count: 8.5, percentage: 'h-[85%]' },
              { day: 'Thu', count: 7, percentage: 'h-[70%]' },
              { day: 'Fri', count: 9.5, percentage: 'h-[95%]' },
              { day: 'Sat', count: 5, percentage: 'h-[50%]' },
              { day: 'Sun', count: 2, percentage: 'h-[20%]' },
            ].map((bar) => (
              <div key={bar.day} className="flex-1 h-full flex flex-col justify-end items-center group relative cursor-pointer">
                {/* Score hover tooltips */}
                <div className="absolute -top-6 bg-[#2d3449] border border-white/10 text-white font-mono text-[10px] py-1 px-2.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-md">
                  {bar.count}h
                </div>

                {/* Animated bar track */}
                <div className="w-full bg-white/[0.02] hover:bg-white/[0.04] rounded-t-xl h-full flex items-end transition-all duration-300">
                  <div
                    className={`w-full primary-gradient rounded-t-xl opacity-80 group-hover:opacity-100 transition-all duration-500 ease-out ${bar.percentage}`}
                  ></div>
                </div>

                <span className="text-[10px] font-mono font-bold mt-3 text-on-surface-variant select-none">
                  {bar.day}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Focus timer widget right panel */}
        <div className="col-span-12 xl:col-span-4 glass-card rounded-3xl p-6 flex flex-col items-center shadow-xl border border-white/5 select-none">
          <h3 className="font-display text-sm font-bold text-on-surface mb-6 text-left w-full">
            Focus Session
          </h3>

          {/* Pomodoro circular indicator */}
          <div className="relative w-52 h-52 flex items-center justify-center mb-6">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="104" cy="104" r="92" fill="transparent" stroke="rgba(23, 31, 51, 1)" strokeWidth="6" />
              <circle
                cx="104"
                cy="104"
                r="92"
                fill="transparent"
                stroke="url(#timerGrad)"
                strokeWidth="7"
                strokeDasharray={dashArray}
                strokeDashoffset={dashOffset}
                strokeLinecap="round"
                className="transition-all duration-500 ease-linear"
              />
              <defs>
                <linearGradient id="timerGrad" x1="0%" x2="100%" y1="0%" y2="100%">
                  <stop offset="0%" stopColor="#8083ff" />
                  <stop offset="100%" stopColor="#adc6ff" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="font-display text-3xl font-extrabold tracking-tighter text-on-surface">
                {formatTime(secondsLeft)}
              </span>
              <span className="text-[9px] font-mono font-bold text-on-surface-variant uppercase tracking-widest mt-0.5">
                POMODORO
              </span>
            </div>
          </div>

          <div className="w-full space-y-4">
            <div className="flex items-center justify-between px-2">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-base">do_not_disturb_on</span>
                <span className="text-xs font-semibold text-on-surface">Block Distractions</span>
              </div>
              
              {/* Checkbox trigger switch */}
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={blockDistractions}
                  onChange={(e) => {
                    setBlockDistractions(e.target.checked);
                    onShowRescueNotification(
                      e.target.checked
                        ? 'Distraction shield activated.'
                        : 'Distraction shield offline.'
                    );
                  }}
                  className="sr-only peer"
                />
                <div className="w-9 h-5 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#8083ff]"></div>
              </label>
            </div>

            {/* Toggle focus trigger buttons */}
            <div className="flex gap-2">
              <button
                onClick={toggleTimer}
                className="flex-1 primary-gradient text-white font-bold py-3 rounded-xl text-xs font-display tracking-widest uppercase glow-primary active:scale-95 transition-transform flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#8083ff]/15"
              >
                <span className="material-symbols-outlined text-base">
                  {timerActive ? 'pause' : 'play_arrow'}
                </span>
                {timerActive ? 'Pause Session' : 'Start Focus'}
              </button>

              <button
                onClick={handleResetTimer}
                className="px-3 py-3 bg-white/5 hover:bg-white/10 border border-white/5 text-white rounded-xl transition-all active:scale-95 cursor-pointer"
                title="Reset timer"
              >
                <span className="material-symbols-outlined text-base font-bold">refresh</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Category distribution and Performance Insights row */}
      <div className="grid grid-cols-12 gap-6">
        {/* Category donut distribution card */}
        <div className="col-span-12 xl:col-span-4 glass-card rounded-3xl p-6 shadow-xl border border-white/5 select-none flex flex-col justify-between">
          <h3 className="font-display text-sm font-bold text-on-surface mb-6">
            Category Distribution
          </h3>

          <div className="relative h-40 flex items-center justify-center">
            {/* Pie/Donut Chart Mockup */}
            <svg className="w-36 h-36 transform -rotate-90">
              {/* Work Segment - 55% */}
              <circle
                cx="72"
                cy="72"
                r="56"
                fill="transparent"
                stroke="#8083ff"
                strokeWidth="15"
                strokeDasharray="351.8"
                strokeDashoffset="158.3" // 55%
              />
              {/* Personal Segment - 30% */}
              <circle
                cx="72"
                cy="72"
                r="56"
                fill="transparent"
                stroke="#adc6ff"
                strokeWidth="15"
                strokeDasharray="351.8"
                strokeDashoffset="246.3" // offset to start after Work
                className="origin-center"
                style={{ transform: 'rotate(198deg)' }}
              />
              {/* Study Segment - 15% */}
              <circle
                cx="72"
                cy="72"
                r="56"
                fill="transparent"
                stroke="#ffb3ad"
                strokeWidth="15"
                strokeDasharray="351.8"
                strokeDashoffset="299.1" // offset to start after Personal
                className="origin-center"
                style={{ transform: 'rotate(306deg)' }}
              />
            </svg>
            <div className="absolute text-center flex flex-col">
              <span className="font-display text-xl font-extrabold text-on-surface">100%</span>
              <span className="text-[8px] font-mono font-bold text-on-surface-variant uppercase tracking-widest mt-0.5">
                TASKS
              </span>
            </div>
          </div>

          <div className="space-y-2 mt-6">
            <div className="flex items-center justify-between text-xs font-semibold">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#8083ff]"></span>
                <span className="text-on-surface-variant">Work tasks</span>
              </div>
              <span className="text-on-surface">55%</span>
            </div>
            
            <div className="flex items-center justify-between text-xs font-semibold">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#adc6ff]"></span>
                <span className="text-on-surface-variant">Personal tasks</span>
              </div>
              <span className="text-on-surface">30%</span>
            </div>

            <div className="flex items-center justify-between text-xs font-semibold">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ffb3ad]"></span>
                <span className="text-on-surface-variant">Study tasks</span>
              </div>
              <span className="text-on-surface">15%</span>
            </div>
          </div>
        </div>

        {/* AI Performance Insights Card */}
        <div className="col-span-12 xl:col-span-8 glass-card rounded-3xl p-6 shadow-xl border-l-4 border-l-[#8083ff] border border-white/5 relative overflow-hidden group flex items-start gap-6 select-none">
          <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-[#8083ff]/10 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-700"></div>

          <div className="bg-[#8083ff]/15 p-4 rounded-2xl shrink-0 border border-[#8083ff]/20 flex items-center justify-center">
            <span className="material-symbols-outlined text-[#c0c1ff] text-2xl animate-pulse">
              auto_awesome
            </span>
          </div>

          <div className="relative z-10 flex-1">
            <div className="flex items-center gap-2.5 mb-2">
              <h3 className="font-display text-base font-bold text-primary">
                AI Peak Performance Insight
              </h3>
              <span className="bg-[#8083ff]/20 text-[#c0c1ff] text-[9px] px-2.5 py-0.5 rounded-full font-mono font-extrabold uppercase tracking-widest border border-[#8083ff]/30">
                Active
              </span>
            </div>

            <p className="text-xs text-on-surface-variant leading-relaxed">
              Insight: Your cognitive load threshold is highest between{' '}
              <span className="text-on-surface font-bold">7 PM and 10 PM</span>. Your task completion
              rate spikes by 42% during these hours. Consider scheduling your most demanding Deep Work
              session for tonight's block.
            </p>

            <div className="mt-5 flex gap-4">
              <button
                onClick={() => onShowRescueNotification('Scheduling deep work block for 7 PM...')}
                className="text-xs font-bold text-[#8083ff] hover:underline cursor-pointer"
              >
                Schedule Deep Work
              </button>
              <button className="text-xs font-bold text-on-surface-variant hover:text-white transition-colors cursor-pointer">
                Ignore for now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
