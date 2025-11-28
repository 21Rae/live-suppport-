import React, { useEffect, useRef } from 'react';
import { LogMessage } from '../types';
import { Bot, User, Cpu } from 'lucide-react';

interface ChatLogProps {
  logs: LogMessage[];
}

const ChatLog: React.FC<ChatLogProps> = ({ logs }) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  return (
    <div className="h-full overflow-y-auto px-4 py-2 space-y-4">
      {logs.length === 0 && (
        <div className="h-full flex flex-col items-center justify-center text-slate-500 text-sm">
          <Bot className="w-10 h-10 mb-2 opacity-20" />
          <p>Ready to connect...</p>
        </div>
      )}
      {logs.map((log) => (
        <div 
          key={log.id} 
          className={`flex items-start ${log.role === 'user' ? 'justify-end' : 'justify-start'}`}
        >
          <div className={`flex max-w-[85%] rounded-2xl px-4 py-3 text-sm shadow-sm
            ${log.role === 'user' 
              ? 'bg-blue-600 text-white rounded-br-none' 
              : log.role === 'system'
              ? 'bg-slate-800/50 text-slate-400 font-mono text-xs border border-slate-700 w-full justify-center py-2'
              : 'bg-slate-700 text-slate-200 rounded-bl-none'
            }`}
          >
            {log.role !== 'user' && log.role !== 'system' && (
              <Bot className="w-4 h-4 mr-2 mt-0.5 shrink-0 text-blue-300" />
            )}
            {log.role === 'system' && (
              <Cpu className="w-3 h-3 mr-2 mt-0.5 shrink-0" />
            )}
            <span className="leading-relaxed">{log.text}</span>
            {log.role === 'user' && (
              <User className="w-4 h-4 ml-2 mt-0.5 shrink-0 text-blue-200" />
            )}
          </div>
        </div>
      ))}
      <div ref={bottomRef} />
    </div>
  );
};

export default ChatLog;