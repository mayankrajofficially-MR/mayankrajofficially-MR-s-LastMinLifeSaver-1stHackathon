import SplineBackground from './SplineBackground';

interface LandingViewProps {
  onEnterApp: () => void;
}

export default function LandingView({ onEnterApp }: LandingViewProps) {
  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#050a15] flex flex-col text-white font-sans select-none">
      {/* 3D Rotating Cube & Interactive Space Particle Field */}
      <SplineBackground type="landing" />

      {/* Atmospheric depth lighting overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#050a15] via-transparent to-transparent pointer-events-none z-1"></div>

      {/* High-fidelity Top Bar Navigation */}
      <header className="relative z-10 w-full max-w-7xl mx-auto flex justify-between items-center px-6 py-4 mt-4 bg-transparent select-none">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[#8083ff] text-3xl font-extrabold animate-pulse">
            bolt
          </span>
          <span className="font-display text-2xl font-black tracking-tight text-white">
            Saver
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 bg-white/5 border border-white/5 px-3.5 py-1.5 rounded-full">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8083ff] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#8083ff]"></span>
            </span>
            <span className="text-[10px] font-mono font-bold tracking-widest text-[#a5a7ff] uppercase">
              System Live
            </span>
          </div>
          
          <button
            onClick={onEnterApp}
            className="px-5 py-2 rounded-full border border-white/10 hover:border-[#8083ff]/40 bg-white/5 hover:bg-white/10 text-xs font-semibold cursor-pointer transition-all duration-300 active:scale-95 text-white"
          >
            Sign In
          </button>
        </div>
      </header>

      {/* Hero Display Typographic Core */}
      <div className="flex-1 flex flex-col items-center justify-center text-center px-4 sm:px-6 relative z-10 max-w-4xl mx-auto space-y-8">
        
        {/* Release Accent Tag */}
        <div className="inline-flex items-center gap-2 bg-[#8083ff]/10 border border-[#8083ff]/20 px-4 py-1.5 rounded-full animate-in fade-in slide-in-from-top-4 duration-700">
          <span className="material-symbols-outlined text-sm text-[#8083ff]">auto_awesome</span>
          <span className="text-[10px] font-mono font-extrabold tracking-widest uppercase text-[#a5a7ff]">
            AI-Prioritized Sequence Engine v2.4
          </span>
        </div>

        {/* Display Typography Header */}
        <div className="space-y-4 animate-in fade-in slide-in-from-top-6 delay-100 duration-800">
          <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-white tracking-tight leading-none">
            Rescue Your Day From <br />
            <span className="bg-gradient-to-r from-[#8083ff] via-[#adc6ff] to-[#ffb3ad] bg-clip-text text-transparent">
              Looming Deadlines
            </span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-on-surface-variant/80 leading-relaxed font-sans font-medium">
            An advanced cognitive workspace built to instantly sequence high-priority workload schedules, mitigate academic pressure, and dynamically analyze your performance velocity in real time.
          </p>
        </div>

        {/* Call to Action Controls */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center w-full animate-in fade-in slide-in-from-top-8 delay-200 duration-1000">
          <button
            onClick={onEnterApp}
            className="w-full sm:w-auto primary-gradient text-xs sm:text-sm font-display font-black px-8 py-4 rounded-2xl hover:scale-105 active:scale-95 transition-all duration-300 shadow-2xl shadow-[#8083ff]/25 cursor-pointer text-white flex items-center justify-center gap-3"
          >
            <span>Launch Cognitive Workspace</span>
            <span className="material-symbols-outlined text-base">arrow_forward</span>
          </button>

          <button
            onClick={onEnterApp}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer text-white/90"
          >
            <span>Explore Dashboard</span>
            <span className="material-symbols-outlined text-base">dashboard</span>
          </button>
        </div>

        {/* Feature Grid highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-12 w-full max-w-3xl animate-in fade-in slide-in-from-bottom-8 delay-300 duration-1000 text-left">
          <div className="p-5 rounded-2xl bg-[#0c1428]/40 border border-white/5 backdrop-blur-md">
            <span className="material-symbols-outlined text-[#8083ff] text-xl mb-2">trending_up</span>
            <h4 className="font-display font-bold text-sm text-white mb-1">Velocity Tracking</h4>
            <p className="text-xs text-on-surface-variant/70 leading-relaxed">Continuous analysis of completed workload percentages and time ratios.</p>
          </div>

          <div className="p-5 rounded-2xl bg-[#0c1428]/40 border border-white/5 backdrop-blur-md">
            <span className="material-symbols-outlined text-[#ff5451] text-xl mb-2">priority_high</span>
            <h4 className="font-display font-bold text-sm text-white mb-1">Rescue Focus</h4>
            <p className="text-xs text-on-surface-variant/70 leading-relaxed">Intelligent highlighting of critical and urgent activities requiring immediate focus.</p>
          </div>

          <div className="p-5 rounded-2xl bg-[#0c1428]/40 border border-white/5 backdrop-blur-md">
            <span className="material-symbols-outlined text-[#10b981] text-xl mb-2">donut_large</span>
            <h4 className="font-display font-bold text-sm text-white mb-1">Circular Progress</h4>
            <p className="text-xs text-on-surface-variant/70 leading-relaxed">Beautiful category breakdown visualization for work, studies, and personal projects.</p>
          </div>
        </div>

      </div>

      {/* Footer copyright */}
      <footer className="relative z-10 w-full max-w-7xl mx-auto px-6 py-6 text-center text-xs text-on-surface-variant/50 select-none flex justify-between items-center border-t border-white/5">
        <p>© 2026 Saver Workspaces. Optimized for professional performance.</p>
        <div className="flex gap-4">
          <span className="hover:text-white transition-colors cursor-pointer">Security Protocol</span>
          <span className="text-white/10">•</span>
          <span className="hover:text-white transition-colors cursor-pointer">System Integrity</span>
        </div>
      </footer>
    </div>
  );
}
