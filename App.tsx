
import React, { useState, useRef, useEffect } from 'react';
import { generateRoadmap } from './services/geminiService';
import { Message, RoadmapData } from './types';
import { RoadmapCard } from './components/RoadmapCard';

const SUGGESTIONS = [
  "Full Stack Python",
  "Modern Web Design",
  "Machine Learning Engineering",
  "Ethical Hacking",
  "Cloud Solutions Architect",
  "Product Design (UX/UI)"
];

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: "✨ Ready to level up your career? I'm your **Career Mentor AI**.\n\nTell me what skill or role you're aiming for, and I'll build you a personalized learning journey!",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const roadmap = await generateRoadmap(text);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: roadmap,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "😔 I encountered a small glitch in my logic. Could you try asking for that roadmap one more time?",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen max-w-5xl mx-auto md:p-6 p-0 font-sans">
      <div className="flex-1 flex flex-col glass-morphism md:rounded-[32px] overflow-hidden shadow-2xl border border-white/40">
        
        {/* Modern Header */}
        <header className="px-8 py-6 flex items-center justify-between border-b border-white/20 bg-white/10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-200 animate-float">
              <span className="text-white text-xl">🎓</span>
            </div>
            <div>
              <h1 className="font-extrabold text-gray-900 text-xl tracking-tight">Mentor AI</h1>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">System Active</span>
              </div>
            </div>
          </div>
          <div className="hidden sm:flex gap-3">
            <button className="p-2.5 rounded-xl bg-white/50 text-gray-600 hover:bg-white transition-all border border-white/60">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" /></svg>
            </button>
          </div>
        </header>

        {/* Chat Canvas */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8 bg-slate-50/30">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 duration-300`}
            >
              <div
                className={`max-w-[90%] md:max-w-[80%] p-5 rounded-3xl relative ${
                  msg.role === 'user'
                    ? 'message-bubble-user rounded-tr-none'
                    : 'message-bubble-bot rounded-tl-none'
                }`}
              >
                {typeof msg.content === 'string' ? (
                  <p className="whitespace-pre-wrap break-words leading-relaxed font-medium">
                    {msg.content}
                  </p>
                ) : (
                  <RoadmapCard data={msg.content as RoadmapData} />
                )}
                
                <div className={`text-[10px] mt-2 font-bold uppercase tracking-tighter ${
                  msg.role === 'user' ? 'text-white/70' : 'text-gray-400'
                }`}>
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          ))}
          
          {isLoading && (
            <div className="flex justify-start items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center animate-pulse">
                ⏳
              </div>
              <div className="flex gap-1.5 p-4 rounded-2xl bg-white shadow-sm">
                <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full animate-bounce [animation-delay:0.4s]"></div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </main>

        {/* Action Center */}
        <footer className="p-6 md:p-8 bg-white/60 border-t border-white/40 backdrop-blur-md">
          {/* Smart Suggestions */}
          {!isLoading && messages.length < 3 && (
            <div className="flex overflow-x-auto gap-2 pb-4 no-scrollbar">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => handleSend(s)}
                  className="px-5 py-2.5 rounded-2xl bg-white border border-indigo-100 text-indigo-600 text-sm font-bold whitespace-nowrap hover:bg-indigo-600 hover:text-white transition-all shadow-sm active:scale-95"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {/* Prompt Engine */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(inputValue);
            }}
            className="flex items-center gap-4 bg-white p-2 rounded-3xl shadow-lg border border-indigo-50 focus-within:ring-2 focus-within:ring-indigo-200 transition-all"
          >
            <div className="p-2">
              <span className="text-xl">💡</span>
            </div>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="What do you want to learn today?"
              disabled={isLoading}
              className="flex-1 bg-transparent py-3 text-gray-800 placeholder-gray-400 font-medium focus:outline-none disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={isLoading || !inputValue.trim()}
              className="px-6 py-3 bg-indigo-600 text-white font-bold rounded-2xl shadow-lg shadow-indigo-100 hover:bg-indigo-700 disabled:bg-gray-200 disabled:shadow-none transition-all flex items-center gap-2 group active:scale-95"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  <span>Send</span>
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </>
              )}
            </button>
          </form>
          <p className="text-center text-[10px] font-bold text-gray-400 mt-4 uppercase tracking-[0.2em]">
            Empowered by Gemini AI Engine
          </p>
        </footer>
      </div>
    </div>
  );
};

export default App;
