import React, { useState, useEffect } from 'react';

const MiniChat = () => {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hey Mario! I have a project idea.", sender: "user" },
  ]);

  useEffect(() => {
    // Simulate a reply after a delay
    const timer = setTimeout(() => {
      setMessages(prev => [
        ...prev,
        { id: 2, text: "Awesome. Is it a web app or an AI system?", sender: "bot" }
      ]);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full max-w-xs bg-zinc-900/50 backdrop-blur-sm border border-white/5 rounded-lg p-4 font-mono text-xs shadow-2xl">
      <div className="flex items-center justify-between mb-3 pb-2 border-b border-white/5">
        <span className="text-subtle">chat_session_01</span>
        <div className="flex gap-1.5">
            <div className="w-2 h-2 rounded-full bg-red-500/20"></div>
            <div className="w-2 h-2 rounded-full bg-yellow-500/20"></div>
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
        </div>
      </div>
      
      <div className="space-y-3 h-32 overflow-hidden flex flex-col justify-end">
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`p-2 rounded max-w-[85%] animate-blur-slide ${
              msg.sender === 'user' 
                ? 'bg-white/10 text-white self-end ml-auto' 
                : 'bg-indigo-500/10 text-indigo-200 border border-indigo-500/20 self-start mr-auto'
            }`}
            style={{ animationDuration: '0.4s' }}
          >
            {msg.text}
          </div>
        ))}
        {messages.length < 2 && (
            <div className="text-subtle/50 text-[10px] animate-pulse">typing...</div>
        )}
      </div>
    </div>
  );
};

export default MiniChat;
