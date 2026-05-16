import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, Crown, Activity, Globe } from 'lucide-react';

const AxxonUI = () => {
  const [payType, setPayType] = useState('One-off');

  const plans = [
    { name: 'Basic', price: '100', msgs: '5,000', bots: '2', dur: '1 Week', icon: <Zap /> },
    { name: 'Spark', price: '300', msgs: '50,000', bots: '6', dur: '1 Month', icon: <Activity /> },
    { name: 'Super', price: '700', msgs: '200,000', bots: '20', dur: '1 Month', icon: <Globe /> },
    { 
      name: 'King', 
      price: '4,000', 
      btc: '0.0503752', eth: '1.7694', sol: '43.842',
      msgs: '10M', bots: 'Unlimited', dur: '1 Year', 
      featured: true, icon: <Crown className="text-yellow-500" />
    },
    { name: 'Ultra', price: '20,000', msgs: 'Unlimited', bots: 'Unlimited', dur: 'Lifetime', icon: <Shield /> }
  ];

  const handlePayment = (coin, amount) => {
    const wallets = {
        USDT: 'TPru9KNWeLS5dquVu5tinfGASSnsZSx5se',
        BTC: '1BAvjcsrPVFrZXBYeYQ5fVtEYgTwDNuJCk',
        ETH: '0xbc18622035C729DD78b2B8c1e2D19F98a4a2050e',
        SOL: 'AUWtLWdfH85Kx7aGW3Yew21cjCchRWy8R6vKWt6hizY3'
    };
    const uri = {
      USDT: `tether:transfer?address=${wallets.USDT}&amount=${amount}`,
      BTC: `bitcoin:${wallets.BTC}?amount=${amount}`,
      ETH: `ethereum:${wallets.ETH}?value=${amount}`,
      SOL: `solana:${wallets.SOL}?amount=${amount}`
    };
    window.location.href = uri[coin];
  };

  return (
    <div className="min-h-screen bg-[#020202] text-white selection:bg-blue-600 relative overflow-hidden">
      
      {/* GLASMORPHIC BACKGROUND BLOBS */}
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-blue-600/20 blur-[120px] rounded-full animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-600/10 blur-[100px] rounded-full"></div>

      <nav className="relative z-10 flex justify-between items-center p-10 max-w-7xl mx-auto">
        <h1 className="text-4xl font-black italic text-blue-500">AXXON</h1>
        <div className="flex bg-white/5 backdrop-blur-xl border border-white/10 p-1 rounded-2xl">
          {['One-off', 'Auto-renew'].map(t => (
            <button key={t} onClick={()=>setPayType(t)} className={`px-6 py-2 rounded-xl text-sm font-bold transition ${payType===t?'bg-blue-600':'text-gray-400'}`}>{t}</button>
          ))}
        </div>
      </nav>

      <div className="relative z-10 text-center py-12">
        <h2 className="text-6xl font-black mb-4">CHOOSE YOUR <span className="text-blue-500">POWER</span></h2>
        <p className="text-gray-500 font-mono tracking-widest uppercase text-xs">Automated Intelligence Protocol v1.0</p>
      </div>

      <div className="relative z-10 max-w-[1600px] mx-auto px-10 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 pb-32">
        {plans.map((p) => (
          <motion.div 
            whileHover={{ y: -10 }}
            className={`relative bg-white/5 backdrop-blur-2xl border ${p.featured ? 'border-blue-500/50 shadow-[0_0_30px_rgba(59,130,246,0.2)]' : 'border-white/10'} p-8 rounded-[2.5rem] flex flex-col`}
          >
            <div className="mb-6 opacity-50">{p.icon}</div>
            <h3 className="text-gray-400 font-bold uppercase text-[10px] tracking-widest">{p.name}</h3>
            <div className="text-4xl font-black my-4">${p.price}</div>
            
            <div className="flex-1 space-y-4 text-sm text-gray-500 border-t border-white/5 pt-6 mb-8">
              <p>• {p.msgs} Messages</p>
              <p>• {p.bots} Bot Slots</p>
              <p>• {p.dur} Runtime</p>
            </div>

            <button 
              onClick={() => handlePayment('USDT', p.price.replace(',',''))}
              className={`w-full py-4 rounded-2xl font-black text-xs tracking-widest transition-all ${p.featured ? 'bg-blue-600 hover:bg-blue-500 shadow-lg' : 'bg-white/5 hover:bg-white hover:text-black'}`}
            >
              INITIALIZE
            </button>
          </motion.div>
        ))}
      </div>

      {/* 24/7 FREE SUPPORT - DIRECT EMAIL */}
      <div className="fixed bottom-10 right-10 z-50">
        <motion.button 
          whileHover={{ scale: 1.1, rotate: 5 }}
          onClick={() => window.location.href = "mailto:neuroforge138@gmail.com?subject=AXXON%20SUPPORT"}
          className="w-20 h-20 bg-blue-600 rounded-[2rem] flex items-center justify-center shadow-[0_0_50px_rgba(37,99,235,0.4)]"
        >
          <Globe className="text-white w-8 h-8" />
        </motion.button>
      </div>

      <footer className="text-center pb-10 opacity-10 hover:opacity-100 transition">
        <button onClick={() => alert("Admin Auth: Input Code 2712")} className="text-[10px] tracking-[0.5em] text-gray-500">CONSOLE // ADMIN</button>
      </footer>
    </div>
  );
};

export default AxxonUI;
