import React from 'react';
import { Truck, Shield, RefreshCcw, Quote, Zap, Timer, Star } from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: 'home' | 'products' | 'support') => void;
}

const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <>
      {/* Hero Section */}
      <div className="relative pt-32 pb-20 sm:pt-40 sm:pb-24 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
           <div className="absolute -top-1/2 -right-1/2 w-[1000px] h-[1000px] rounded-full bg-blue-600/10 blur-3xl opacity-50 pointer-events-none"></div>
           <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-200 via-blue-400 to-purple-400">
            Next Gen Commerce
          </h1>
          <p className="mt-4 text-xl text-slate-400 max-w-2xl mx-auto mb-10">
            Experience shopping reimagined. High-performance gear meets instant, AI-powered support.
          </p>
          <div className="flex justify-center gap-4">
            <button onClick={() => onNavigate('products')} className="px-8 py-3 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-medium transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)]">
              Shop Collection
            </button>
            <button onClick={() => onNavigate('support')} className="px-8 py-3 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-medium transition-all">
              Track Order
            </button>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="py-12 bg-slate-950/50 border-y border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6 rounded-2xl bg-slate-900/30 border border-slate-800/50">
              <div className="w-12 h-12 bg-blue-900/50 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-400">
                <Truck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Fast Global Shipping</h3>
              <p className="text-slate-400 text-sm">Free express delivery on orders over $100. We ship to over 50 countries worldwide.</p>
            </div>
            <div className="p-6 rounded-2xl bg-slate-900/30 border border-slate-800/50">
              <div className="w-12 h-12 bg-purple-900/50 rounded-full flex items-center justify-center mx-auto mb-4 text-purple-400">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">2-Year Warranty</h3>
              <p className="text-slate-400 text-sm">Every product includes our comprehensive coverage for peace of mind.</p>
            </div>
            <div className="p-6 rounded-2xl bg-slate-900/30 border border-slate-800/50">
              <div className="w-12 h-12 bg-green-900/50 rounded-full flex items-center justify-center mx-auto mb-4 text-green-400">
                <RefreshCcw className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">30-Day Returns</h3>
              <p className="text-slate-400 text-sm">Not perfect? Return it within 30 days for a full refund, no questions asked.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Promotional Banner */}
      <div className="relative py-16 overflow-hidden bg-gradient-to-r from-blue-900 to-indigo-900 border-y border-white/10">
         <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
         <div className="absolute -right-20 -top-20 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl"></div>
         <div className="absolute -left-20 -bottom-20 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl"></div>
         
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-start gap-6">
               <div className="hidden md:flex w-20 h-20 bg-white/10 rounded-2xl items-center justify-center backdrop-blur-md border border-white/20">
                  <Zap className="w-10 h-10 text-yellow-400 fill-current" />
               </div>
               <div>
                 <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-1 bg-yellow-500/20 text-yellow-300 text-xs font-bold uppercase tracking-wider rounded border border-yellow-500/30">Limited Time</span>
                    <div className="flex items-center text-blue-200 text-sm">
                       <Timer className="w-4 h-4 mr-1" /> Ends in 24h
                    </div>
                 </div>
                 <h2 className="text-3xl font-bold text-white mb-2">Level Up Your Setup</h2>
                 <p className="text-blue-100 max-w-lg">
                   Get <span className="font-bold text-white">20% off</span> all Accessories and Electronics this week. Upgrade your workspace with the latest gear.
                 </p>
               </div>
            </div>
            <button onClick={() => onNavigate('products')} className="px-8 py-4 bg-white text-blue-900 font-bold rounded-full hover:bg-blue-50 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 min-w-[160px]">
              Shop Sale
            </button>
         </div>
      </div>

       {/* Testimonials */}
       <div className="py-20 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <h2 className="text-3xl font-bold text-white text-center mb-12">Trusted by Creators</h2>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { name: "Alex Chen", role: "Software Engineer", text: "The ergonomic chair completely changed my work from home setup. Fast delivery too!" },
                { name: "Sarah Miller", role: "Digital Artist", text: "Aura's support agent helped me track my package in seconds. The future of shopping is here." },
                { name: "Jordan Lee", role: "Pro Gamer", text: "Best mechanical keyboard I've ever used. The build quality is insane for the price." }
              ].map((t, i) => (
                <div key={i} className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800 relative">
                  <Quote className="w-8 h-8 text-blue-900/50 absolute top-4 right-4" />
                  <div className="flex items-center gap-1 text-amber-500 mb-4">
                    {[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 fill-current" />)}
                  </div>
                  <p className="text-slate-300 mb-6 italic">"{t.text}"</p>
                  <div>
                    <div className="font-bold text-white">{t.name}</div>
                    <div className="text-xs text-slate-500">{t.role}</div>
                  </div>
                </div>
              ))}
           </div>
        </div>
      </div>
    </>
  );
};

export default HomePage;