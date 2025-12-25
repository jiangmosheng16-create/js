
import React from 'react';

interface HeaderProps {
  onRefresh: () => void;
  loading: boolean;
  lastSync: Date | null;
}

const Header: React.FC<HeaderProps> = ({ onRefresh, loading, lastSync }) => {
  return (
    <header className="flex flex-col md:flex-row md:items-center justify-between p-6 bg-slate-900/50 border-b border-slate-800 backdrop-blur-md sticky top-0 z-50">
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center shadow-lg shadow-amber-500/20">
          <svg className="w-6 h-6 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
        </div>
        <div>
          <h1 className="text-xl font-bold text-white">金属追踪 Pro</h1>
          <p className="text-xs text-slate-400">全球大宗商品指数与技术分析</p>
        </div>
      </div>

      <div className="mt-4 md:mt-0 flex items-center space-x-4">
        {lastSync && (
          <div className="text-right hidden sm:block">
            <p className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">最后更新</p>
            <p className="text-sm text-slate-300">{lastSync.toLocaleTimeString()}</p>
          </div>
        )}
        <button
          onClick={onRefresh}
          disabled={loading}
          className={`flex items-center space-x-2 px-4 py-2 rounded-full font-medium transition-all duration-300 ${
            loading 
              ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
              : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/20 active:scale-95'
          }`}
        >
          <svg className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          <span>{loading ? '拉取中...' : '刷新数据'}</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
