import React from 'react';
import { ProductPackage, ColorPalette } from '../types';
import { motion } from 'motion/react';
import { 
  Download, 
  Palette, 
  Target, 
  ShoppingBag, 
  Type, 
  Image as ImageIcon,
  CheckCircle2,
  Calendar,
  Clock,
  Sparkles,
  ArrowRight
} from 'lucide-react';

interface Props {
  product: ProductPackage;
  journeyStage: string;
  timeLeft: string;
}

export const ProductDisplay: React.FC<Props> = ({ product, journeyStage, timeLeft }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-12"
    >
      {/* Product Header */}
      <header className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="bg-[#B7A58B] text-[#F7F1E8] text-[9px] px-2 py-0.5 uppercase tracking-[0.2em] font-bold">
            Current Hourly Output
          </span>
        </div>
        <h2 className="text-4xl md:text-5xl font-serif italic text-[#2F2B27] leading-tight max-w-2xl">
          {product.title}
        </h2>
        <p className="text-sm md:text-base text-[#B7A58B] italic font-serif underline underline-offset-8 decoration-[#D8C3A5]">
          {product.hook}
        </p>
      </header>

      {/* Product Illustration Mockup Area */}
      <div className="relative h-64 bg-white/40 overflow-hidden rounded-sm border border-[#D8C3A5] shadow-inner flex items-center justify-center p-8 group">
        <div className="absolute top-4 left-4 text-[9px] uppercase tracking-widest opacity-30 flex items-center gap-2">
          <ImageIcon size={10} />
          Visual Architecture Output
        </div>
        
        <motion.div 
          initial={{ rotate: 0, y: 10 }}
          animate={{ rotate: 3, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-48 h-64 bg-white border border-neutral-100 shadow-2xl flex flex-col p-6 items-center relative"
        >
          <div className="w-full h-1.5 bg-[#D8C3A5]/50 mb-6" />
          <p className="font-serif text-sm text-center mb-1 italic opacity-80">Digital Keepsake</p>
          <h3 className="text-center text-[10px] font-bold uppercase tracking-[.2em] mb-4 opacity-40">
            {product.title.split(' ').slice(0, 2).join(' ')}
          </h3>
          <div className="w-8 h-[0.5px] bg-[#B7A58B] mb-6" />
          <div className="flex flex-col gap-2 w-full opacity-10">
            <div className="h-0.5 bg-neutral-900 w-full" />
            <div className="h-0.5 bg-neutral-900 w-3/4" />
            <div className="h-0.5 bg-neutral-900 w-5/6" />
          </div>
        </motion.div>
      </div>

      {/* Detailed Description */}
      <section className="space-y-6">
        <div className="prose prose-neutral max-w-none">
          <p className="text-xs md:text-sm leading-relaxed text-[#2F2B27] opacity-90 first-letter:text-3xl first-letter:font-serif first-letter:italic first-letter:mr-1 first-letter:float-left">
            {product.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-[#D8C3A5]/30">
          <div className="space-y-4">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-[#B7A58B]">Included Assets</h3>
            <ul className="text-[10px] space-y-2 uppercase tracking-tighter opacity-80">
              {product.whatsIncluded.map((item, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-[#D8C3A5]">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-[#B7A58B]">Commercial Positioning</h3>
            <div className="space-y-2">
              <p className="text-2xl font-serif text-[#2F2B27]">
                {product.pricing.suggestedPrice}
                <span className="text-[9px] uppercase tracking-widest opacity-50 ml-3">{product.pricing.classification}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.pricing.upsells.map((u, i) => (
                  <span key={i} className="text-[8px] uppercase tracking-widest bg-white border border-[#D8C3A5]/50 px-2 py-0.5 opacity-60">
                    + {u}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Design Details & Tech Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 border-t border-[#D8C3A5]">
        <div className="space-y-3">
          <h4 className="text-[9px] font-bold uppercase tracking-widest text-[#B7A58B]">Design Brief</h4>
          <div className="space-y-2 text-[10px]">
            <p className="opacity-60">Style: {product.designBrief.style}</p>
            <div className="flex gap-1.5 mt-2">
              {product.designBrief.palette.colors.map((c, i) => (
                <div key={i} className="w-6 h-6 border border-white" style={{ backgroundColor: c }} />
              ))}
            </div>
            <p className="mt-2 leading-relaxed italic">{product.designBrief.typography}</p>
          </div>
        </div>
        
        <div className="space-y-3">
          <h4 className="text-[9px] font-bold uppercase tracking-widest text-[#B7A58B]">Tech Specs</h4>
          <div className="text-[10px] space-y-1.5 uppercase tracking-tighter">
            <p><span className="opacity-40 mr-2">Formats:</span> {product.techSpecs.formats}</p>
            <p><span className="opacity-40 mr-2">Res:</span> {product.techSpecs.resolution}</p>
            <p><span className="opacity-40 mr-2">Dims:</span> {product.techSpecs.dimensions}</p>
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="text-[9px] font-bold uppercase tracking-widest text-[#B7A58B]">Mockup Concepts</h4>
          <ul className="text-[9px] italic opacity-60 space-y-1">
            {product.mockups.map((m, i) => <li key={i}>{i+1}. {m}</li>)}
          </ul>
        </div>
      </section>

      {/* Interactive Sample/Social Area */}
      <section className="bg-white/60 p-8 border border-[#D8C3A5]/30">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-[10px] font-bold uppercase tracking-widest">Sample Social Hook</h3>
          <Target size={14} className="opacity-20" />
        </div>
        <div className="bg-[#2F2B27] text-[#F7F1E8] p-6 text-xs italic leading-relaxed border-l-4 border-[#B7A58B]">
          "{product.validationHook}"
        </div>
      </section>

      {/* Next Hour Bridge Overlay */}
      <div className="mt-8 p-6 bg-[#B7A58B]/10 border border-[#B7A58B]/20">
        <span className="text-[8px] uppercase tracking-[0.3em] font-bold text-[#B7A58B] block mb-2">Bridge to Next Hourly Cycle</span>
        <p className="text-xs italic leading-relaxed opacity-80">{product.nextHourBridge}</p>
      </div>
    </motion.div>
  );
};
