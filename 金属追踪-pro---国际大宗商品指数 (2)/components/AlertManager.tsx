
import React, { useState } from 'react';
import { Alert, MetalData } from '../types';

interface AlertManagerProps {
  alerts: Alert[];
  metals: MetalData[];
  onAddAlert: (alert: Omit<Alert, 'id'>) => void;
  onDeleteAlert: (id: string) => void;
  onToggleAlert: (id: string) => void;
}

const AlertManager: React.FC<AlertManagerProps> = ({ alerts, metals, onAddAlert, onDeleteAlert, onToggleAlert }) => {
  const [selectedSymbol, setSelectedSymbol] = useState(metals[0]?.symbol || '');
  const [threshold, setThreshold] = useState('');
  const [condition, setCondition] = useState<'above' | 'below'>('above');

  const handleAdd = () => {
    if (!threshold || isNaN(parseFloat(threshold))) return;
    onAddAlert({
      symbol: selectedSymbol,
      threshold: parseFloat(threshold),
      condition,
      active: true
    });
    setThreshold('');
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 h-full">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-white flex items-center">
          <svg className="w-5 h-5 mr-2 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          价格预警
        </h3>
      </div>

      <div className="space-y-4 mb-8 bg-slate-800/50 p-4 rounded-2xl border border-slate-700/50">
        <div className="grid grid-cols-2 gap-3">
          <select 
            value={selectedSymbol}
            onChange={(e) => setSelectedSymbol(e.target.value)}
            className="bg-slate-800 text-sm border border-slate-700 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {metals.map(m => <option key={m.symbol} value={m.symbol}>{m.name}</option>)}
          </select>
          <select 
            value={condition}
            onChange={(e) => setCondition(e.target.value as any)}
            className="bg-slate-800 text-sm border border-slate-700 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="above">价格高于</option>
            <option value="below">价格低于</option>
          </select>
        </div>
        <div className="flex space-x-3">
          <input 
            type="number"
            value={threshold}
            onChange={(e) => setThreshold(e.target.value)}
            placeholder="输入阈值..."
            className="flex-1 bg-slate-800 text-sm border border-slate-700 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button 
            onClick={handleAdd}
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-xl text-sm font-bold transition-colors"
          >
            添加
          </button>
        </div>
      </div>

      <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
        {alerts.length === 0 ? (
          <p className="text-center text-slate-500 text-sm py-8">尚未设置预警</p>
        ) : (
          alerts.map(alert => (
            <div key={alert.id} className="flex items-center justify-between p-3 bg-slate-800/30 rounded-xl border border-slate-700/30">
              <div>
                <p className="text-sm font-bold text-white">{alert.symbol}</p>
                <p className="text-xs text-slate-400">
                  {alert.condition === 'above' ? '高于' : '低于'} {alert.threshold}
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <button 
                  onClick={() => onToggleAlert(alert.id)}
                  className={`p-1.5 rounded-lg transition-colors ${alert.active ? 'bg-indigo-500/20 text-indigo-400' : 'bg-slate-700/50 text-slate-500'}`}
                  title={alert.active ? "点击禁用" : "点击激活"}
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
                  </svg>
                </button>
                <button 
                  onClick={() => onDeleteAlert(alert.id)}
                  className="p-1.5 rounded-lg bg-rose-500/10 text-rose-500 hover:bg-rose-500/20 transition-colors"
                  title="删除"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AlertManager;
