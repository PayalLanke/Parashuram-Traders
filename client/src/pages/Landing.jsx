import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShieldCheck, UserCircle, ArrowRight } from 'lucide-react';

export const Landing = () => {
  // Generate random particles for the background
  const particles = Array.from({ length: 30 }).map((_, i) => ({
    id: i,
    size: Math.random() * 4 + 1,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 20 + 10,
    delay: Math.random() * 5,
    color: i % 3 === 0 ? 'bg-cyan-400' : i % 2 === 0 ? 'bg-emerald-400' : 'bg-blue-500'
  }));

  return (
    <div className="min-h-screen bg-[#040B16] flex flex-col font-sans relative overflow-hidden text-white selection:bg-cyan-500/30">
      
      {/* Dynamic Background Particles */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className={`absolute rounded-full ${p.color}`}
            style={{ 
              width: p.size, 
              height: p.size, 
              left: `${p.x}%`, 
              top: `${p.y}%`,
              boxShadow: `0 0 10px 2px var(--color-primary)`
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0.2, 0.8, 0.2]
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: "linear"
            }}
          />
        ))}
        {/* Subtle center glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-cyan-900/20 blur-[120px] rounded-full"></div>
      </div>

      <main className="flex-1 flex flex-col items-center justify-center relative z-10 px-4 pt-20">
        
        {/* Top Badge */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glow-box mb-12 rounded-full"
        >
          <div className="bg-[#0B1524] border border-cyan-500/30 rounded-full px-6 py-2 flex items-center gap-3">
            <ShieldCheck size={16} className="text-cyan-400" />
            <span className="text-sm font-bold tracking-widest text-white uppercase">Parashuram Traders <span className="text-emerald-400 ml-2">• INDIA</span></span>
          </div>
        </motion.div>

        {/* Hero Headline */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-center max-w-5xl mx-auto"
        >
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.1]">
            Transforming Building Materials into <br/>
            <span className="text-gradient drop-shadow-lg">Smart Construction Solutions</span>
          </h1>
          
          <p className="mt-8 text-lg md:text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
            An AI-driven digital inventory platform enabling real-time stock 
            intelligence, precision customer segmentation, and seamless billing 
            management.
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-14 flex flex-col sm:flex-row items-center gap-6"
        >
          <Link to="/login">
            <button className="bg-white text-gray-900 hover:bg-gray-100 px-8 py-4 rounded-full font-bold flex items-center gap-3 transition-transform hover:scale-105 shadow-[0_0_20px_rgba(255,255,255,0.2)] text-lg">
              <ShieldCheck size={20} className="text-blue-600" />
              Login as Admin / Staff
            </button>
          </Link>
          
          <Link to="/register">
            <button className="bg-[#1E293B] border border-slate-700 hover:border-cyan-500/50 hover:bg-[#1E293B]/80 text-white px-8 py-4 rounded-full font-medium flex items-center gap-3 transition-all hover:scale-105 text-lg">
              <UserCircle size={20} className="text-emerald-400" />
              Register as Partner
              <ArrowRight size={18} className="text-slate-400 ml-1" />
            </button>
          </Link>
        </motion.div>

      </main>
      
      {/* Footer minimal */}
      <footer className="relative z-10 py-8 text-center text-slate-500 text-xs tracking-[0.2em] font-medium uppercase">
        PARASHURAM TRADERS FRAMEWORK • V3.0
      </footer>
    </div>
  );
};
