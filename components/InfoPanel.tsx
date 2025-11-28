import React, { useEffect, useRef } from 'react';
import { Package, Calendar, Clock, MapPin, AlertCircle } from 'lucide-react';
import { getAllOrders, getAllAppointments } from '../services/mockData';

interface InfoPanelProps {
  activeId?: string | null;
}

const InfoPanel: React.FC<InfoPanelProps> = ({ activeId }) => {
  const orders = getAllOrders();
  const appointments = getAllAppointments();
  const activeItemRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeId && activeItemRef.current) {
      activeItemRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [activeId]);

  return (
    <div className="space-y-6">
      <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
        <h3 className="text-lg font-semibold mb-4 flex items-center text-blue-400">
          <Package className="w-5 h-5 mr-2" /> Recent Orders
        </h3>
        <div className="space-y-3">
          {orders.map((order) => (
            <div 
              key={order.id} 
              id={`item-${order.id}`}
              ref={activeId === order.id ? activeItemRef : null}
              className={`p-3 rounded-lg text-sm transition-all duration-500 border
                ${activeId === order.id 
                  ? 'bg-blue-600/30 border-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.5)] scale-[1.02]' 
                  : 'bg-slate-700/50 border-transparent'}`}
            >
              <div className="flex justify-between items-start mb-1">
                <span className="font-medium text-slate-200">{order.id}</span>
                <span className={`px-2 py-0.5 rounded text-xs font-medium 
                  ${order.status === 'delivered' ? 'bg-green-500/20 text-green-300' : 
                    order.status === 'shipped' ? 'bg-blue-500/20 text-blue-300' : 
                    order.status === 'cancelled' ? 'bg-red-500/20 text-red-300' :
                    'bg-yellow-500/20 text-yellow-300'}`}>
                  {order.status.toUpperCase()}
                </span>
              </div>
              <p className="text-slate-400 mb-1">{order.items.join(', ')}</p>
              <div className="flex items-center text-slate-500 text-xs">
                <Clock className="w-3 h-3 mr-1" /> EST: {order.estimatedDelivery}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
        <h3 className="text-lg font-semibold mb-4 flex items-center text-purple-400">
          <Calendar className="w-5 h-5 mr-2" /> Upcoming Appointments
        </h3>
        <div className="space-y-3">
          {appointments.map((appt) => (
            <div 
              key={appt.id} 
              id={`item-${appt.id}`}
              ref={activeId === appt.id ? activeItemRef : null}
              className={`p-3 rounded-lg text-sm transition-all duration-500 border
                ${activeId === appt.id 
                  ? 'bg-purple-600/30 border-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.5)] scale-[1.02]' 
                  : 'bg-slate-700/50 border-transparent'}`}
            >
              <div className="font-medium text-slate-200 mb-1">{appt.type}</div>
              <div className="text-slate-400 text-xs mb-2">with {appt.doctor}</div>
              <div className="flex items-center text-slate-500 text-xs">
                <Clock className="w-3 h-3 mr-1" /> {new Date(appt.date).toLocaleString()}
              </div>
              <div className="flex items-center text-slate-500 text-xs mt-1">
                <MapPin className="w-3 h-3 mr-1" /> {appt.location}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-blue-900/20 rounded-xl p-4 border border-blue-500/30 flex items-start">
        <AlertCircle className="w-5 h-5 text-blue-400 mr-3 shrink-0 mt-0.5" />
        <div className="text-sm text-blue-200/80">
          <p className="font-semibold mb-1">Context Aware</p>
          <p>The agent can "see" this data. Try asking: "Where is my order ending in 345?" or "Do I have any appointments coming up?"</p>
        </div>
      </div>
    </div>
  );
};

export default InfoPanel;