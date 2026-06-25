import { useState, useEffect, useRef } from 'react';
import { ChatMessage } from '../types';

interface AssistantViewProps {
  onShowRescueNotification: (msg: string) => void;
}

export default function AssistantView({ onShowRescueNotification }: AssistantViewProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'user',
      text: 'Plan my evening',
    },
    {
      id: 'msg-2',
      sender: 'ai',
      text: 'Based on your missed deadlines and upcoming project, here is a high-efficiency recovery plan for tonight:',
      strategicPlan: {
        title: 'STRATEGIC PLAN',
        items: [
          {
            time: '6:00 PM',
            label: 'Deep Work: Study',
            description: 'Finish Chapter 4 & 5. Phone locked.',
            color: 'border-l-[#8083ff] text-[#8083ff]',
          },
          {
            time: '8:00 PM',
            label: 'Project Review',
            description: 'Finalize proposal draft for marketing.',
            color: 'border-l-[#adc6ff] text-[#adc6ff]',
          },
          {
            time: '9:00 PM',
            label: 'Mandatory Rest',
            description: 'Screen-free cool down. 8h sleep target.',
            color: 'border-l-[#ffb3ad] text-[#ffb3ad]',
          },
        ],
      },
    },
  ]);

  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    // Add user message
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal('');
    setIsTyping(true);

    // Simulate AI response after a short delay
    setTimeout(() => {
      setIsTyping(false);

      let aiText = '';
      let strategicPlan = undefined;

      const normText = text.toLowerCase();
      if (normText.includes('urgent')) {
        aiText = 'Your highest immediate risk is your Calculus Quiz. If we complete "Solve Questions" by 8:00 PM, we clear the critical threat zone. Keep absolute focus!';
      } else if (normText.includes('reschedule') || normText.includes('missed')) {
        aiText = 'Missed tasks detected: Calculus formula sheets and Quiz prep. I have buffered 30 minutes at 8:00 PM for Final Revision. Calendars updated!';
      } else if (normText.includes('finish everything')) {
        aiText = 'Based on your current 75% velocity and 5 available hours, you are highly likely to complete 100% of today\'s prioritized queue by 8:45 PM. You have an 8-minute head start!';
      } else {
        aiText = `Understood. I've processed your request regarding "${text}". Calculating optimal focus sequences and energy intervals now... Complete strategic sequence active.`;
      }

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: aiText,
        strategicPlan,
      };

      setMessages((prev) => [...prev, aiMsg]);
    }, 1400);
  };

  const handleAddCalendar = () => {
    onShowRescueNotification('Strategic Recovery Plan added to your calendar successfully! 📅');
  };

  return (
    <div className="flex flex-col h-[calc(100vh-10rem)] max-w-4xl mx-auto">
      {/* Scrollable Chat Message Canvas */}
      <section className="flex-1 overflow-y-auto px-4 py-6 flex flex-col gap-6 scroll-hide">
        {/* Helper Top Graphic */}
        <div className="flex flex-col items-center mb-6 text-center select-none">
          <div className="w-14 h-14 rounded-2xl primary-gradient flex items-center justify-center shadow-2xl mb-4">
            <span className="material-symbols-outlined text-white text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              smart_toy
            </span>
          </div>
          <h3 className="font-display text-lg font-bold text-on-surface">How can I save your day?</h3>
          <p className="text-xs text-on-surface-variant font-medium mt-1">
            I am synchronized with your calendar, tasks, and cognitive energy levels.
          </p>
        </div>

        {/* Message elements */}
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div key={msg.id} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[85%] rounded-2xl p-4 shadow-lg border backdrop-blur-md ${
                  isUser
                    ? 'bg-[#171f33]/80 border-white/5 rounded-tr-none text-on-surface'
                    : 'bg-gradient-to-br from-[#8083ff]/15 to-[#adc6ff]/10 border-[#8083ff]/20 rounded-tl-none text-on-surface-variant'
                }`}
              >
                {/* AI Badge */}
                {!isUser && (
                  <div className="flex items-center gap-1.5 mb-2 text-primary">
                    <span className="material-symbols-outlined text-xs">auto_awesome</span>
                    <span className="font-mono text-[9px] font-extrabold uppercase tracking-widest">
                      {msg.strategicPlan?.title || 'AI CONSULTANT'}
                    </span>
                  </div>
                )}

                {/* Text Body */}
                <p className="text-sm font-medium leading-relaxed text-on-surface">{msg.text}</p>

                {/* Strategic Plan Schedule Cards */}
                {msg.strategicPlan && (
                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {msg.strategicPlan.items.map((item, idx) => (
                      <div
                        key={idx}
                        className={`glass-panel p-3.5 rounded-xl border-l-4 flex flex-col justify-between ${item.color}`}
                      >
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider mb-1">
                          {item.time}
                        </span>
                        <span className="text-xs font-bold text-on-surface">{item.label}</span>
                        <p className="text-[10px] text-on-surface-variant mt-1.5 italic">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Action trigger buttons inside AI messages */}
                {msg.strategicPlan && (
                  <div className="mt-5 flex flex-wrap gap-3">
                    <button
                      onClick={handleAddCalendar}
                      className="bg-[#8083ff]/20 hover:bg-[#8083ff]/30 text-[#c0c1ff] border border-[#8083ff]/30 px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shadow-sm"
                    >
                      <span className="material-symbols-outlined text-sm font-bold">check_circle</span>
                      Add to Calendar
                    </button>
                    <button
                      onClick={() => onShowRescueNotification('Adjusting times... Request sent.')}
                      className="text-on-surface-variant hover:text-white px-4 py-2 text-xs font-bold transition-all cursor-pointer"
                    >
                      Adjust times
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {/* Dynamic typing indicator bubble */}
        {isTyping && (
          <div className="flex justify-start items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-primary border border-white/5 shadow-md">
              <span className="material-symbols-outlined text-sm">smart_toy</span>
            </div>
            <div className="flex gap-1.5 p-3 px-4 bg-white/5 rounded-2xl rounded-tl-none border border-white/5">
              <div className="w-1.5 h-1.5 bg-[#8083ff] rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
              <div className="w-1.5 h-1.5 bg-[#8083ff] rounded-full animate-bounce" style={{ animationDelay: '0.15s' }}></div>
              <div className="w-1.5 h-1.5 bg-[#8083ff] rounded-full animate-bounce" style={{ animationDelay: '0.3s' }}></div>
            </div>
          </div>
        )}

        <div ref={chatEndRef} />
      </section>

      {/* Suggested quick replies bar */}
      <div className="flex flex-wrap gap-2.5 justify-center py-4 select-none">
        <button
          onClick={() => handleSendMessage("What's urgent?")}
          className="glass-panel hover:bg-[#ff5451]/10 transition-all px-4 py-2 rounded-full text-xs font-bold text-on-surface-variant border-white/5 flex items-center gap-2 cursor-pointer group hover:text-white"
        >
          <span className="material-symbols-outlined text-xs text-[#ff5451] group-hover:scale-110 transition-transform">
            priority_high
          </span>
          What's urgent?
        </button>

        <button
          onClick={() => handleSendMessage('Reschedule my missed tasks')}
          className="glass-panel hover:bg-[#adc6ff]/10 transition-all px-4 py-2 rounded-full text-xs font-bold text-on-surface-variant border-white/5 flex items-center gap-2 cursor-pointer group hover:text-white"
        >
          <span className="material-symbols-outlined text-xs text-secondary group-hover:scale-110 transition-transform">
            update
          </span>
          Reschedule my missed tasks
        </button>

        <button
          onClick={() => handleSendMessage('Can I finish everything today?')}
          className="glass-panel hover:bg-[#8083ff]/10 transition-all px-4 py-2 rounded-full text-xs font-bold text-on-surface-variant border-white/5 flex items-center gap-2 cursor-pointer group hover:text-white"
        >
          <span className="material-symbols-outlined text-xs text-primary group-hover:scale-110 transition-transform">
            analytics
          </span>
          Can I finish everything today?
        </button>
      </div>

      {/* Form Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage(inputVal);
        }}
        className="glass-panel rounded-2xl p-2.5 flex items-center gap-2 shadow-2xl border-white/10 group focus-within:border-[#8083ff]/50 transition-all"
      >
        <button
          type="button"
          onClick={() => onShowRescueNotification('File attachment interface loaded.')}
          className="w-11 h-11 flex items-center justify-center text-on-surface-variant hover:text-white transition-colors cursor-pointer"
          title="Attach file"
        >
          <span className="material-symbols-outlined text-xl">attach_file</span>
        </button>

        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="Ask anything, or 'Voice Task'..."
          className="flex-1 bg-transparent border-none focus:ring-0 text-sm text-on-surface placeholder:text-on-surface-variant/30 py-3 outline-none"
        />

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onShowRescueNotification('Listening...')}
            className="w-9 h-9 flex items-center justify-center text-on-surface-variant hover:text-white transition-colors cursor-pointer"
            title="Voice input"
          >
            <span className="material-symbols-outlined text-lg">mic</span>
          </button>
          
          <button
            type="submit"
            className="w-11 h-11 primary-gradient rounded-xl flex items-center justify-center text-white shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer hover:shadow-[#8083ff]/20"
            title="Send message"
          >
            <span className="material-symbols-outlined text-lg">send</span>
          </button>
        </div>
      </form>
    </div>
  );
}
