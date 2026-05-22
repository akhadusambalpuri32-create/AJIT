import React from 'react';
import { calculateSolar } from '@/src/lib/calculatorLogic';
import { formatCurrency } from '@/src/lib/utils';
import { motion } from 'motion/react';
import { Info, Calculator as CalcIcon, Zap, Wallet, TrendingUp } from 'lucide-react';

export default function SolarCalculator() {
  const [bill, setBill] = React.useState<number>(1500);
  const [isKw, setIsKw] = React.useState(false);
  
  const result = calculateSolar(bill, isKw);

  return (
    <div id="calculator" className="bg-white rounded-3xl shadow-xl border border-slate-200/60 overflow-hidden">
      <div className="p-6 md:p-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-primary-blue/5 rounded-2xl">
              <CalcIcon className="w-6 h-6 text-primary-blue" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-primary-blue tracking-tight uppercase">Solar Savings Calculator</h2>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-0.5">Odisha State Edition</p>
            </div>
          </div>
          <button
            onClick={() => setIsKw(!isKw)}
            className="self-start text-[10px] font-black text-primary-blue bg-primary-blue/5 px-4 py-2 rounded-lg hover:bg-primary-blue/10 transition-colors uppercase tracking-widest border border-primary-blue/10"
          >
            Switch to {isKw ? 'Bill Amount' : 'System Size'}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Inputs */}
          <div>
            <div className="space-y-8">
              <div>
                <label className="text-xs font-black text-gray-500 uppercase tracking-widest block mb-4">
                  {isKw ? 'Desired System Size (kW)' : 'Average Monthly Bill (₹)'}
                </label>
                
                <input
                  type="range"
                  min={isKw ? 1 : 500}
                  max={isKw ? 20 : 10000}
                  step={isKw ? 1 : 500}
                  value={bill}
                  onChange={(e) => setBill(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-primary-blue mb-6"
                />
                
                <div className="flex items-center gap-4">
                  <div className="relative group">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">
                      {isKw ? '' : '₹'}
                    </span>
                    <input
                      type="number"
                      value={bill}
                      onChange={(e) => setBill(Number(e.target.value))}
                      className="pl-8 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-black text-2xl text-primary-blue w-40 focus:ring-2 focus:ring-primary-blue/20 outline-none transition-all group-hover:border-primary-blue/30"
                    />
                  </div>
                  <span className="text-lg font-bold text-gray-400 uppercase tracking-tight">
                    {isKw ? 'Kilowatts' : 'Rupees / Month'}
                  </span>
                </div>
              </div>

              <div className="bg-primary-blue/5 p-5 rounded-2xl border border-primary-blue/10 flex gap-4">
                <Info className="w-5 h-5 text-primary-blue shrink-0 mt-0.5" />
                <p className="text-sm text-primary-blue/80 font-medium leading-relaxed">
                  Recommended System: <strong className="text-primary-blue font-black">{result.systemSizeKw} kW</strong>. <br/>
                  Estimated Generation: <strong className="text-primary-blue font-black">{result.monthlyGeneration} units</strong>/month.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-5 glass-card rounded-2xl">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 text-center">Panels Needed</p>
                  <p className="text-2xl font-black text-primary-blue text-center">{result.estimatedPanels} <span className="text-sm font-bold text-gray-400">Pcs</span></p>
                </div>
                <div className="p-5 glass-card rounded-2xl">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 text-center">Roof Space</p>
                  <p className="text-2xl font-black text-primary-blue text-center">{result.systemSizeKw * 80} <span className="text-sm font-bold text-gray-400">Sq.ft</span></p>
                </div>
              </div>
            </div>
          </div>

          {/* Results Card */}
          <div className="calc-gradient rounded-[2rem] p-8 md:p-10 text-white shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent-green/10 blur-[100px] rounded-full transition-all group-hover:scale-110"></div>
            
            <div className="relative z-10">
              <h3 className="text-xl font-black uppercase tracking-tight mb-8">Investment Summary</h3>
              
              <div className="space-y-5 mb-10">
                <div className="flex justify-between items-center pb-5 border-b border-white/10">
                  <span className="text-blue-100 text-sm font-bold uppercase tracking-wide">Total Project Cost</span>
                  <span className="font-black text-2xl tracking-tight">{formatCurrency(result.totalCost)}</span>
                </div>
                <div className="flex justify-between items-center pb-5 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="text-blue-100 text-sm font-bold uppercase tracking-wide">Central Subsidy</span>
                    <div className="group/info relative">
                      <Info className="w-3.5 h-3.5 text-blue-300 cursor-help" />
                      <div className="hidden group-hover/info:block absolute bottom-full left-1/2 -translate-x-1/2 mb-2 p-3 bg-white text-ink text-[10px] font-bold rounded-xl shadow-2xl w-40 z-20">
                        PM Surya Ghar official subsidy structure applied.
                      </div>
                    </div>
                  </div>
                  <span className="font-black text-xl text-green-400">-{formatCurrency(result.centralSubsidy)}</span>
                </div>
                <div className="flex justify-between items-center pb-5 border-b border-white/10">
                  <span className="text-blue-100 text-sm font-bold uppercase tracking-wide">Odisha State Subsidy</span>
                  <span className="font-black text-xl text-green-400">-{formatCurrency(result.stateSubsidy)}</span>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl flex justify-between items-center text-primary-blue mb-10 shadow-lg">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-0.5">Final Effective Price</p>
                  <p className="text-4xl font-black tracking-tighter">{formatCurrency(result.effectivePrice)}</p>
                </div>
                <div className="text-right">
                   <p className="text-[9px] text-gray-400 font-bold uppercase tracking-tight italic">*Estimated Price</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-8">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2 mb-1">
                    <TrendingUp className="w-4 h-4 text-accent-green" />
                    <span className="text-[10px] uppercase font-black text-blue-300">ROI Period</span>
                  </div>
                  <span className="text-xl font-black">~3.5 Years</span>
                </div>
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Wallet className="w-4 h-4 text-accent-green" />
                    <span className="text-[10px] uppercase font-black text-blue-300">Monthly Saving</span>
                  </div>
                  <span className="text-xl font-black">₹{Math.round(result.monthlyGeneration * 7)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="px-8 py-4 bg-gray-50 border-t border-gray-100 text-center">
        <p className="text-xs text-gray-500">
          *Costs are approximate market prices and may vary based on chosen brand and site conditions.
        </p>
      </div>
    </div>
  );
}
