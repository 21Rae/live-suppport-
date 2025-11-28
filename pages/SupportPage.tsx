import React from 'react';
import AgentInterface from '../components/AgentInterface';

const SupportPage: React.FC = () => {
  return (
    <div className="pt-32 pb-20 min-h-screen bg-gradient-to-b from-slate-950 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Need Help? Just Ask <span className="text-blue-500">Aura</span>.
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Skip the queue. Our AI voice agent can track your order, reschedule appointments, and answer questions instantly.
          </p>
        </div>

        {/* Embed the Agent Interface */}
        <div className="bg-slate-900/50 rounded-3xl p-4 md:p-8 border border-slate-800 shadow-2xl backdrop-blur-sm">
            <AgentInterface />
        </div>
      </div>
    </div>
  );
};

export default SupportPage;