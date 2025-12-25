
import React from 'react';
import { MetalData } from '../types';

interface MetalCardProps {
  item: MetalData;
  onClick: () => void;
}

const MetalCard: React.FC<MetalCardProps> = ({ item, onClick }) => {
  const isUp = !item.change.toString().startsWith('-');
  const colorClass = isUp ? 'text-emerald-400' : 'text-rose-400';
  const bgBadgeClass = isUp ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400';

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 hover:border-slate-700 transition-all duration-300 group shadow-sm hover:shadow-xl hover:shadow-indigo-500/5 cursor-pointer" onClick={onClick}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">{item.symbol}</span>
          <h3 className="text-lg font-semibold text-white group-hover:text-indigo-300 transition-colors">{item.name}</h3>
        </div>
        <div className={`px-2 py-1 rounded-md text-xs font-bold ${bgBadgeClass}`}>
          {isUp ? '▲' : '▼'} {item.changePercent}
        </div>
      </div>

      <div className="mb-6">
        <div className="text-3xl font-bold text-slate-100 flex items-baseline">
          {item.price}
          <span className="text-sm font-normal text-slate-500 ml-2">{item.unit}</span>
        </div>
        <div className={`text-sm font-medium mt-1 ${colorClass}`}>
          今日 {isUp ? '上涨' : '下跌'} {item.change} {item.unit}
        </div>
        
        {/* 新增：区间预警标签 */}
        <div className="mt-4 flex items-center">
          <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
            item.isWithinBuffer 
              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/20' 
              : 'bg-amber-500/20 text-amber-400 border border-amber-500/20'
          }`}>
            {item.isWithinBuffer ? '中轨 ±15% 区间内' : '显著偏离中轨 (>15%)'}
          </span>
        </div>

        <div className="text-[10px] text-slate-600 mt-4 flex items-center">
          <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          数据更新: {item.lastUpdated || '实时'}
        </div>
      </div>

      <div className="pt-4 border-t border-slate-800">
        <div className="flex justify-between items-center mb-1">
          <span className="text-xs text-slate-500">周布林中轨 (20W)</span>
          <span className="text-sm font-mono text-indigo-400 font-bold">{item.weeklyBBMiddle}</span>
        </div>
        <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
          <div 
            className="h-full bg-indigo-500 rounded-full transition-all duration-1000" 
            style={{ width: item.isWithinBuffer ? '100%' : '40%' }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default MetalCard;
