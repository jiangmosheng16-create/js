
import React, { useState } from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer
} from 'recharts';
import { fetchHistoricalData } from '../services/geminiService';
import { MetalHistory, MetalData } from '../types';

interface HistoryPanelProps {
  metal: MetalData;
  history: MetalHistory;
  onClose: () => void;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900 border border-slate-700 p-4 rounded-xl shadow-2xl backdrop-blur-md">
        <p className="text-xs font-bold text-slate-500 mb-2 uppercase tracking-wider">{label}</p>
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center justify-between space-x-8">
            <span className="text-sm" style={{ color: entry.color }}>{entry.name}:</span>
            <span className="text-sm font-mono font-bold text-white">{entry.value}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const HistoryPanel: React.FC<HistoryPanelProps> = ({ metal, history, onClose }) => {
  const [timeframe, setTimeframe] = useState('6个月');
  const [loading, setLoading] = useState(false);

  const handleFetchHistory = async () => {
    setLoading(true);
    try {
      const data = await fetchHistoricalData(metal.symbol, timeframe);
      // 这里我们可以更新历史数据，但在当前实现中，历史数据是从父组件传递过来的
      // 我们可以考虑将历史数据的更新逻辑移到父组件
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div className="flex items-center justify-between w-full md:w-auto">
          <div>
            <h3 className="text-2xl font-bold text-white mb-1">{metal.name} 历史数据分析</h3>
            <p className="text-slate-500 text-sm">回顾历史趋势与布林带水平</p>
          </div>
          <button 
            onClick={onClose}
            className="ml-4 p-2 rounded-full hover:bg-slate-800 transition-colors"
          >
            <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
          <select 
            value={timeframe}
            onChange={(e) => setTimeframe(e.target.value)}
            className="bg-slate-800 text-sm border border-slate-700 rounded-xl px-4 py-2 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="1个月">最近1个月</option>
            <option value="3个月">最近3个月</option>
            <option value="6个月">最近6个月</option>
            <option value="1年">最近1年</option>
          </select>
          <button 
            onClick={handleFetchHistory}
            disabled={loading}
            className={`bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2 rounded-xl text-sm font-bold transition-all shadow-lg shadow-indigo-600/20 ${loading ? 'opacity-50 cursor-not-allowed' : 'active:scale-95'}`}
          >
            {loading ? '分析中...' : '更新历史'}
          </button>
        </div>
      </div>

      {!history ? (
        <div className="h-[400px] flex items-center justify-center border-2 border-dashed border-slate-800 rounded-3xl bg-slate-900/50">
          <div className="text-center">
            <svg className="w-12 h-12 text-slate-700 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            <p className="text-slate-600 italic font-medium">暂无历史数据</p>
          </div>
        </div>
      ) : (
        <div className="space-y-10">
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={history.history}
                margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis 
                  dataKey="date" 
                  stroke="#64748b" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                  dy={10}
                />
                <YAxis 
                  stroke="#64748b" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                  tickFormatter={(val) => `$${val}`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend 
                  verticalAlign="top" 
                  align="right" 
                  height={36}
                  iconType="circle"
                  formatter={(value) => <span className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">{value}</span>}
                />
                <Line 
                  name="现货价格"
                  type="monotone" 
                  dataKey="price" 
                  stroke="#6366f1" 
                  strokeWidth={3}
                  dot={{ r: 4, fill: '#6366f1', strokeWidth: 2, stroke: '#0f172a' }}
                  activeDot={{ r: 6, strokeWidth: 0 }}
                  animationDuration={1500}
                />
                <Line 
                  name="周布林中轨"
                  type="monotone" 
                  dataKey="bbMiddle" 
                  stroke="#10b981" 
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={false}
                  animationDuration={1500}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-800">
                  <th className="pb-4 text-xs font-bold text-slate-500 uppercase tracking-widest">日期</th>
                  <th className="pb-4 text-xs font-bold text-slate-500 uppercase tracking-widest">价格</th>
                  <th className="pb-4 text-xs font-bold text-slate-500 uppercase tracking-widest">周布林中轨</th>
                  <th className="pb-4 text-xs font-bold text-slate-500 uppercase tracking-widest">相对位置与区间状态</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50">
                {history.history.map((entry, idx) => {
                  const diff = entry.price - entry.bbMiddle;
                  const ratio = Math.abs(diff / entry.bbMiddle);
                  const isInside = ratio <= 0.15;
                  const percentDiff = ((diff / entry.bbMiddle) * 100).toFixed(2);
                  
                  return (
                    <tr key={idx} className="group hover:bg-white/5 transition-colors">
                      <td className="py-4 text-sm font-medium text-slate-300">{entry.date}</td>
                      <td className="py-4 text-sm font-mono text-white font-bold">${entry.price.toLocaleString()}</td>
                      <td className="py-4 text-sm font-mono text-indigo-400">${entry.bbMiddle.toLocaleString()}</td>
                      <td className="py-4 text-sm font-medium">
                        <div className="flex flex-col space-y-1">
                          <span className={diff >= 0 ? 'text-emerald-400' : 'text-rose-400'}>
                            {diff >= 0 ? '▲' : '▼'} {Math.abs(diff).toFixed(2)} ({percentDiff}%)
                          </span>
                          <span className={`text-[10px] font-bold ${isInside ? 'text-emerald-500/60' : 'text-amber-500/60'}`}>
                            {isInside ? '● 在 ±15% 区间内' : '○ 偏离区间'}
                          </span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default HistoryPanel;
