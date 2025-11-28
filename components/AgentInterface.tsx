import React, { useState, useEffect, useCallback } from 'react';
import { Phone, PhoneOff, Mic, MicOff, Settings, Activity, ArrowRight, X } from 'lucide-react';
import Visualizer from './Visualizer';
import InfoPanel from './InfoPanel';
import ChatLog from './ChatLog';
import { liveService } from '../services/geminiLiveService';
import { ConnectionState, LogMessage } from '../types';

const AgentInterface: React.FC = () => {
  const [status, setStatus] = useState<ConnectionState>(ConnectionState.DISCONNECTED);
  const [logs, setLogs] = useState<LogMessage[]>([]);
  const [volume, setVolume] = useState(0);
  const [isMicMuted, setIsMicMuted] = useState(false);
  const [activeItemId, setActiveItemId] = useState<string | null>(null);

  const addLog = useCallback((role: 'user' | 'agent' | 'system', text: string) => {
    setLogs(prev => [...prev, {
      id: Math.random().toString(36).substring(7),
      role,
      text,
      timestamp: Date.now()
    }]);
  }, []);

  useEffect(() => {
    liveService.onStatusChange = (s) => {
      setStatus(s as ConnectionState);
      if (s === ConnectionState.DISCONNECTED) {
        setIsMicMuted(false);
        setActiveItemId(null);
      }
    };
    liveService.onLogMessage = addLog;
    liveService.onVolumeLevel = setVolume;
    liveService.onActiveItem = (id) => {
      setActiveItemId(id);
      if (id) {
        setTimeout(() => setActiveItemId((prev) => (prev === id ? null : prev)), 5000);
      }
    };

    return () => {
      liveService.disconnect();
    };
  }, [addLog]);

  const handleConnect = async () => {
    await liveService.connect();
  };

  const handleDisconnect = async () => {
    await liveService.disconnect();
  };

  const handleMute = () => {
    const newMuted = !isMicMuted;
    setIsMicMuted(newMuted);
    liveService.setMute(newMuted);
  };

  // ----------------------------------------------------------------------
  // Idle State: Just a Call Button
  // ----------------------------------------------------------------------
  if (status === ConnectionState.DISCONNECTED) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
          <button 
            onClick={handleConnect}
            className="relative w-24 h-24 bg-gradient-to-b from-blue-500 to-blue-600 rounded-full flex items-center justify-center shadow-xl hover:scale-105 active:scale-95 transition-all duration-300 border border-blue-400"
          >
            <Phone className="w-10 h-10 text-white fill-current" />
            <span className="absolute -right-2 -top-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-[10px] font-bold border-2 border-slate-900">1</span>
          </button>
        </div>
        
        <h3 className="text-2xl font-bold text-white mt-8 mb-3">Speak with Aura</h3>
        <p className="text-slate-400 max-w-sm mx-auto leading-relaxed mb-8">
          Instant answers about your orders, appointments, and products. No waiting on hold.
        </p>
        
        <div className="flex items-center gap-4 text-sm text-slate-500">
           <span className="flex items-center"><Activity className="w-4 h-4 mr-1 text-green-500" /> Online Now</span>
           <span>•</span>
           <span>Wait time: &lt; 1 min</span>
        </div>
      </div>
    );
  }

  // ----------------------------------------------------------------------
  // Active State: Full Interface
  // ----------------------------------------------------------------------
  return (
    <div className="w-full h-[600px] flex flex-col lg:grid lg:grid-cols-12 gap-6 animate-in fade-in zoom-in duration-300">
      
      {/* Left Column: Visualizer & Controls */}
      <div className="lg:col-span-4 flex flex-col bg-slate-800 rounded-3xl shadow-2xl overflow-hidden border border-slate-700 relative">
        {/* Header */}
        <div className="p-4 border-b border-slate-700 bg-slate-800/80 backdrop-blur-sm z-10 flex justify-between items-center">
          <div className="flex items-center gap-2">
             <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
             <span className="text-sm font-medium text-slate-200">Live Call</span>
          </div>
          <button onClick={handleDisconnect} className="p-2 hover:bg-slate-700 rounded-full text-slate-400 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Visualizer Area */}
        <div className="flex-1 flex flex-col items-center justify-center relative bg-gradient-to-b from-slate-800 to-slate-900">
            <Visualizer isActive={status === ConnectionState.CONNECTED} volume={volume} />
            {status === ConnectionState.CONNECTING && (
              <p className="absolute bottom-20 text-slate-400 animate-pulse text-sm">Connecting to Aura...</p>
            )}
        </div>

        {/* Controls */}
        <div className="p-6 border-t border-slate-700 bg-slate-800 z-10">
          <div className="flex items-center justify-center gap-6">
            <button 
              className={`p-4 rounded-full transition-all duration-300 shadow-lg ${isMicMuted ? 'bg-slate-600 text-red-400 ring-2 ring-red-500/50' : 'bg-slate-700 text-white hover:bg-slate-600'}`}
              onClick={handleMute}
              title={isMicMuted ? "Unmute" : "Mute"}
            >
              {isMicMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
            </button>

            <button 
              onClick={handleDisconnect}
              className="p-6 rounded-full bg-red-500 hover:bg-red-600 text-white shadow-xl shadow-red-500/30 transition-all duration-300 hover:scale-105 active:scale-95"
              title="End Call"
            >
              <PhoneOff className="w-8 h-8" />
            </button>
          </div>
        </div>
      </div>

      {/* Middle Column: Chat Log */}
      <div className="lg:col-span-4 bg-slate-800/50 rounded-3xl border border-slate-700 overflow-hidden flex flex-col min-h-[300px]">
        <div className="p-4 border-b border-slate-700 bg-slate-800/80 backdrop-blur-sm">
          <h2 className="font-semibold text-slate-200 text-sm uppercase tracking-wider">Transcript</h2>
        </div>
        <div className="flex-1 overflow-hidden relative">
          <ChatLog logs={logs} />
        </div>
      </div>

      {/* Right Column: Dynamic Data (Orders/Appts) */}
      <div className="lg:col-span-4 bg-slate-900 rounded-3xl border border-slate-700/50 overflow-y-auto p-1">
        <InfoPanel activeId={activeItemId} />
      </div>

    </div>
  );
};

export default AgentInterface;