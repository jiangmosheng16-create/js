
import React, { useState, useEffect, useCallback } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';

// 导入类型定义
import { 
  MetalData, 
  MetalHistory, 
  Alert, 
  GroundingSource, 
  MetalDashboardState 
} from './types';

// 导入服务
import { fetchMetalIndices, fetchHistoricalData } from './services/geminiService';

// 导入组件
import Header from './components/Header';
import MetalCard from './components/MetalCard';
import HistoryPanel from './components/HistoryPanel';
import AlertManager from './components/AlertManager';
import GroundingLinks from './components/GroundingLinks';

const App: React.FC = () => {
  // 状态管理
  const [state, setState] = useState<MetalDashboardState>({
    data: [],
    sources: [],
    loading: true,
    lastSync: null,
    error: null
  });
  
  const [nextTime, setNextTime] = useState('');
  const [selectedMetal, setSelectedMetal] = useState<string | null>(null);
  const [metalHistory, setMetalHistory] = useState<MetalHistory | null>(null);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  // 加载金属数据
  const loadMetalData = useCallback(async () => {
    setState(prev => ({ ...prev, loading: true, error: null }));
    try {
      const { data, sources } = await fetchMetalIndices();
      setState({
        data,
        sources,
        loading: false,
        lastSync: new Date(),
        error: null
      });
    } catch (error) {
      setState(prev => ({
        ...prev,
        loading: false,
        error: '获取金属数据失败，请稍后重试'
      }));
      console.error('Failed to fetch metal data:', error);
    }
  }, []);

  // 加载历史数据
  const loadHistoryData = useCallback(async (symbol: string, timeframe: string = '6个月') => {
    try {
      const history = await fetchHistoricalData(symbol, timeframe);
      setMetalHistory(history);
    } catch (error) {
      console.error('Failed to fetch historical data:', error);
    }
  }, []);

  // 处理金属卡片点击
  const handleMetalCardClick = (symbol: string) => {
    setSelectedMetal(symbol);
    loadHistoryData(symbol);
    setShowHistory(true);
  };

  // 处理关闭历史面板
  const handleCloseHistory = () => {
    setShowHistory(false);
    setSelectedMetal(null);
    setMetalHistory(null);
  };

  // 处理添加预警
  const handleAddAlert = (alert: Omit<Alert, 'id'>) => {
    const newAlert: Alert = {
      ...alert,
      id: Date.now().toString()
    };
    setAlerts(prev => [...prev, newAlert]);
  };

  // 处理删除预警
  const handleDeleteAlert = (id: string) => {
    setAlerts(prev => prev.filter(alert => alert.id !== id));
  };

  // 处理切换预警状态
  const handleToggleAlert = (id: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === id ? { ...alert, active: !alert.active } : alert
    ));
  };

  // 倒计时逻辑
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const target = new Date();
      target.setHours(10, 0, 0, 0);
      
      if (now > target) {
        target.setDate(target.getDate() + 1);
      }
      
      const diff = target.getTime() - now.getTime();
      const h = Math.floor(diff / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      
      setNextTime(`${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`);
      
      // 每天10:00自动更新数据
      if (h === 0 && m === 0 && s === 0) {
        loadMetalData();
        // 发送通知
        if ('Notification' in window && Notification.permission === 'granted') {
          new Notification('金属追踪 Pro', {
            body: '10:00 行情已更新',
            icon: '/favicon.ico'
          });
        }
      }
    }, 1000);
    
    return () => clearInterval(timer);
  }, [loadMetalData]);

  // 初始化加载数据
  useEffect(() => {
    loadMetalData();
    
    // 请求通知权限
    if ('Notification' in window && Notification.permission !== 'granted') {
      Notification.requestPermission();
    }
  }, [loadMetalData]);

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200">
      {/* 头部 */}
      <Header 
        onRefresh={loadMetalData} 
        loading={state.loading} 
        lastSync={state.lastSync}
      />
      
      {/* 主要内容 */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* 状态卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="bg-slate-900/50 p-4 rounded-2xl border-l-4 border-indigo-500">
            <p className="text-[10px] text-slate-500 font-bold uppercase">10:00 推送倒计时</p>
            <p className="text-xl font-black font-mono">{nextTime}</p>
          </div>
          <div className="bg-slate-900/50 p-4 rounded-2xl border-l-4 border-emerald-500">
            <p className="text-[10px] text-slate-500 font-bold uppercase">实时监控</p>
            <p className="text-xl font-black">7 核心金属已覆盖</p>
          </div>
        </div>
        
        {/* 错误提示 */}
        {state.error && (
          <div className="bg-red-500/10 border border-red-500 rounded-lg p-4 mb-8 text-red-300">
            {state.error}
          </div>
        )}
        
        {/* 金属卡片网格 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {state.data.map((metal) => (
            <MetalCard 
              key={metal.symbol} 
              item={metal} 
              onClick={() => handleMetalCardClick(metal.symbol)}
            />
          ))}
        </div>
        
        {/* 加载状态 */}
        {state.loading && state.data.length === 0 && (
          <div className="text-center py-20 text-slate-500">
            正在链接全球市场数据...
          </div>
        )}
        
        {/* 数据来源 */}
        {state.sources.length > 0 && (
          <GroundingLinks sources={state.sources} />
        )}
        
        {/* 预警管理 */}
        <AlertManager 
          alerts={alerts}
          metals={state.data}
          onAddAlert={handleAddAlert}
          onDeleteAlert={handleDeleteAlert}
          onToggleAlert={handleToggleAlert}
        />
        
        {/* 历史数据面板 */}
        {showHistory && selectedMetal && metalHistory && (
          <HistoryPanel 
            metal={state.data.find(m => m.symbol === selectedMetal)!}
            history={metalHistory}
            onClose={handleCloseHistory}
          />
        )}
      </main>
    </div>
  );
};

export default App;
