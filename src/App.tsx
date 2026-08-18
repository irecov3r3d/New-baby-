/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState, useMemo } from 'react';
import { getEngineState } from './lib/engine-logic';
import { useProductEngine } from './lib/hooks';
import { EngineState, ProductPackage } from './types';
import { ProductDisplay } from './components/ProductDisplay';
import { motion, AnimatePresence } from 'motion/react';
import { Loader2, RefreshCcw, ShieldCheck, AlertCircle, Clock } from 'lucide-react';
import { PRODUCT_TABLE } from './constants/engine-data';

export default function App() {
  const [now, setNow] = useState(new Date());
  const [product, setProduct] = useState<ProductPackage | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const state = useMemo(() => getEngineState(now), [now]);
  const { generateProduct } = useProductEngine();

  // Update clock every minute
  useEffect(() => {
    const timer = setInterval(() => {
      const d = new Date();
      if (d.getHours() !== now.getHours()) {
        setNow(d);
      }
    }, 60000);
    return () => clearInterval(timer);
  }, [now]);

  // Fetch product when state changes
  useEffect(() => {
    let mounted = true;
    
    const fetchProduct = async () => {
      setLoading(true);
      setError(null);
      try {
        const result = await generateProduct(state);
        if (mounted) setProduct(result);
      } catch (err) {
        if (mounted) setError('The engine is recalibrating. Please check your connection or try again later.');
        console.error(err);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchProduct();
    return () => { mounted = false; };
  }, [state.dateSeed]);

  const timeLeft = useMemo(() => {
    const nextHour = new Date(now);
    nextHour.setHours(now.getHours() + 1, 0, 0, 0);
    const diff = nextHour.getTime() - now.getTime();
    const mins = Math.floor(diff / 60000);
    const secs = Math.floor((diff % 60000) / 1000);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }, [now]);

  return (
    <div className="min-h-screen bg-[#F7F1E8] text-[#2F2B27] font-sans selection:bg-[#D8C3A5]/30">
      {/* Editorial Header */}
      <header className="max-w-[1440px] mx-auto px-8 pt-8 flex justify-between items-end border-b border-[#D8C3A5] pb-6">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-[0.2em] opacity-60 mb-1">Autonomous Hourly Creator Engine</span>
          <h1 className="text-4xl md:text-5xl font-serif italic font-medium leading-none">New Life Digital</h1>
        </div>
        
        <div className="flex items-center gap-12">
          <div className="text-right hidden md:block">
            <p className="text-[10px] uppercase tracking-widest opacity-60">Journey Stage</p>
            <p className="text-sm font-semibold uppercase">{state.dayOfWeek}: {state.journeyStage}</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] uppercase tracking-widest opacity-60">Engine Status</p>
            <p className="text-sm font-semibold uppercase flex items-center justify-end gap-2">
              <span className="w-2 h-2 rounded-full bg-green-600"></span>
              Active v1.0
            </p>
          </div>
        </div>
      </header>

      <main className="max-w-[1440px] mx-auto px-8 pt-12 pb-24">
        <div className="grid grid-cols-12 gap-12">
          {/* Left Sidebar: State Extraction */}
          <aside className="col-span-12 lg:col-span-3 border-r border-[#D8C3A5]/50 pr-8 space-y-8 h-full">
            <div className="space-y-6">
              <h2 className="text-[11px] uppercase tracking-[0.2em] text-[#B7A58B] font-bold">Silent State Extraction</h2>
              <div className="space-y-4 bg-white/40 p-6 border border-[#D8C3A5]/20">
                <div>
                  <p className="text-[10px] uppercase opacity-50 mb-1">Active Hour</p>
                  <p className="text-xl font-serif">{state.militaryHour.toString().padStart(2, '0')}:00 <span className="text-xs italic opacity-60">LOCAL</span></p>
                </div>
                <div>
                  <p className="text-[10px] uppercase opacity-50 mb-1">Date Seed</p>
                  <p className="text-sm font-mono">{state.dateSeed}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase opacity-50 mb-1">Design Style</p>
                  <p className="text-sm">{state.variation.style}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase opacity-50 mb-1">Buyer Persona</p>
                  <p className="text-sm">{state.variation.persona}</p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-[#2F2B27] text-[#F7F1E8] rounded-sm">
              <p className="text-[10px] uppercase tracking-widest opacity-70 mb-2 flex items-center gap-2">
                <Clock size={12} />
                Next Hour Evolution
              </p>
              <p className="text-lg font-mono font-bold text-[#D8C3A5] mb-2">{timeLeft}</p>
              <p className="text-[10px] leading-relaxed italic opacity-80 border-t border-white/10 pt-2">
                The engine naturally recalibrates every 60 minutes to maintain market freshness.
              </p>
            </div>
          </aside>

          {/* Center Content: Product Display */}
          <section className="col-span-12 lg:col-span-6 min-h-[60vh]">
            <AnimatePresence mode="wait">
              {loading ? (
                <motion.div 
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center py-24 space-y-4"
                >
                  <Loader2 className="animate-spin text-[#B7A58B]" size={48} strokeWidth={1} />
                  <div className="text-center">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#B7A58B]">Synchronizing Seeds</p>
                    <p className="text-sm font-serif italic opacity-60">Synthesizing hourly product package...</p>
                  </div>
                </motion.div>
              ) : error ? (
                <motion.div 
                  key="error"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-center justify-center py-24 text-center space-y-6"
                >
                  <AlertCircle size={48} className="text-[#D8C3A5]/50" />
                  <div>
                    <h2 className="text-xl font-serif mb-2">Engine Disconnect</h2>
                    <p className="text-[#B7A58B] text-sm leading-relaxed">{error}</p>
                  </div>
                  <button 
                    onClick={() => setNow(new Date())}
                    className="flex items-center gap-2 bg-[#2F2B27] text-[#F7F1E8] px-8 py-4 text-[10px] uppercase tracking-widest hover:bg-[#2F2B27]/90 transition-colors"
                  >
                    <RefreshCcw size={16} />
                    Attempt Reconnect
                  </button>
                </motion.div>
              ) : product && (
                <ProductDisplay 
                  key={state.dateSeed} 
                  product={product} 
                  journeyStage={state.journeyStage} 
                  timeLeft={timeLeft}
                />
              )}
            </AnimatePresence>
          </section>

          {/* Right Sidebar: 24-Hour Table */}
          <aside className="col-span-12 lg:col-span-3 border-l border-[#D8C3A5]/50 pl-8 h-full">
            <h2 className="text-[11px] uppercase tracking-[0.2em] text-[#B7A58B] font-bold mb-6">24-Hour Product Table</h2>
            <div className="space-y-[1px] bg-[#D8C3A5]/20 p-[1px]">
              {PRODUCT_TABLE.map((p) => {
                const isActive = p.hour === state.militaryHour;
                const isPast = p.hour < state.militaryHour;
                return (
                  <div 
                    key={p.hour}
                    className={`flex justify-between items-center px-3 py-2 text-[10px] bg-[#F7F1E8] ${isActive ? 'bg-[#B7A58B]/10 font-bold border-l-2 border-[#2F2B27]' : isPast ? 'opacity-40' : ''}`}
                  >
                    <span className="font-mono">{p.hour.toString().padStart(2, '0')}</span>
                    <span className="truncate ml-4 flex-1 text-right">{p.title}</span>
                  </div>
                );
              })}
            </div>
            
            <div className="mt-12 pt-12 border-t border-[#D8C3A5]/50">
               <div className="flex items-center gap-2 text-[#B7A58B] mb-4">
                <ShieldCheck size={18} />
                <span className="text-[10px] font-bold uppercase tracking-widest">Safety Guardrail</span>
              </div>
              <p className="text-[10px] leading-relaxed text-[#2F2B27]/60 italic">
                Our engine prioritizes organization and celebration. All clinical or medical tracking templates are for record-keeping only and do not constitute professional medical advice.
              </p>
            </div>
          </aside>
        </div>
      </main>

      <footer className="max-w-[1440px] mx-auto px-8 pb-12 pt-8 border-t border-[#D8C3A5] flex flex-col md:flex-row justify-between items-center text-[9px] tracking-[0.3em] opacity-40 uppercase font-medium">
        <span>© {now.getFullYear()} NEW LIFE DIGITAL ENGINE</span>
        <span className="my-2 md:my-0">Mission: Preserve Every Journey</span>
        <span>Auto-Generation Mode: Active</span>
      </footer>
    </div>
  );
}

