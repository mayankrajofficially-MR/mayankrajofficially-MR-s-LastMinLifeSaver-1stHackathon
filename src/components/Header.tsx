import React, { useState } from 'react';

interface HeaderProps {
  title: string;
  onSearch: (query: string) => void;
  onWhatShouldIDo: () => void;
  currentTab: string;
}

export default function Header({
  title,
  onSearch,
  onWhatShouldIDo,
  currentTab,
}: HeaderProps) {
  const [searchVal, setSearchVal] = useState('');

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchVal(e.target.value);
    onSearch(e.target.value);
  };

  return (
    <header className="fixed top-0 right-0 w-[calc(100%-16rem)] z-40 bg-[#0b1326]/30 backdrop-blur-2xl border-b border-white/10 shadow-md flex justify-between items-center h-20 px-8 select-none">
      {/* Title section */}
      <div className="flex items-center gap-4">
        <h2 className="font-display text-2xl font-extrabold tracking-tight text-on-surface">
          {title}
        </h2>
      </div>

      {/* Control bar */}
      <div className="flex items-center gap-6">
        {/* Dynamic Search Box */}
        <div className="relative group hidden lg:block">
          <input
            type="text"
            value={searchVal}
            onChange={handleSearchChange}
            placeholder="Search tasks, deadlines..."
            className="bg-[#171f33]/50 border border-white/10 rounded-full px-6 py-2 pl-12 w-64 focus:ring-2 focus:ring-[#8083ff]/50 focus:border-[#8083ff]/50 outline-none transition-all placeholder-on-surface-variant/40 text-sm"
          />
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-lg">
            search
          </span>
        </div>

        {/* AI Action trigger */}
        <button
          onClick={onWhatShouldIDo}
          className="bg-[#ff5451] text-white font-bold px-5 py-2.5 rounded-full hover:brightness-110 active:scale-95 transition-all text-xs font-display tracking-wider flex items-center gap-2 cursor-pointer shadow-lg shadow-[#ff5451]/20"
        >
          <span className="material-symbols-outlined text-sm font-bold animate-pulse">
            bolt
          </span>
          What Should I Do Right Now?
        </button>

        {/* Action utility buttons */}
        <div className="flex items-center gap-2 text-on-surface-variant">
          <button className="p-2 hover:bg-white/5 rounded-full transition-colors cursor-pointer" title="Voice Search">
            <span className="material-symbols-outlined text-xl">mic</span>
          </button>
          
          <button className="p-2 hover:bg-white/5 rounded-full transition-colors relative cursor-pointer" title="Notifications">
            <span className="material-symbols-outlined text-xl">notifications</span>
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#ff5451] rounded-full"></span>
          </button>

          <button className="p-2 hover:bg-white/5 rounded-full transition-colors cursor-pointer" title="Settings">
            <span className="material-symbols-outlined text-xl">settings</span>
          </button>
        </div>
      </div>
    </header>
  );
}
