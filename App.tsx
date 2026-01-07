
import React, { useState, useCallback, useEffect } from 'react';
import { CalculationResult } from './types';
import ManualCalculator from './components/ManualCalculator';
import AISmartCalculator from './components/AISmartCalculator';
import HistoryList from './components/HistoryList';

const App: React.FC = () => {
  const [history, setHistory] = useState<CalculationResult[]>([]);
  const [activeTab, setActiveTab] = useState<'manual' | 'ai'>('manual');

  const addToHistory = useCallback((calc: Omit<CalculationResult, 'id' | 'timestamp'>) => {
    const newEntry: CalculationResult = {
      ...calc,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date()
    };
    setHistory(prev => [newEntry, ...prev]);
  }, []);

  const clearHistory = () => {
    if (window.confirm('Bạn có chắc chắn muốn xóa toàn bộ lịch sử?')) {
      setHistory([]);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Header */}
      <header className="bg-indigo-600 text-white shadow-lg py-6 px-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-white p-2 rounded-lg">
              <i className="fas fa-plus-circle text-indigo-600 text-2xl"></i>
            </div>
            <h1 className="text-2xl font-bold tracking-tight">SmartSum</h1>
          </div>
          <div className="hidden sm:block text-indigo-100 text-sm italic">
            Tính toán thông minh hơn mỗi ngày
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow max-w-4xl mx-auto w-full p-4 sm:p-6 space-y-8">
        {/* Tabs */}
        <div className="flex bg-white rounded-xl shadow-sm p-1 border border-slate-200">
          <button
            onClick={() => setActiveTab('manual')}
            className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all duration-200 flex items-center justify-center space-x-2 ${
              activeTab === 'manual' 
                ? 'bg-indigo-100 text-indigo-700 shadow-inner' 
                : 'text-slate-500 hover:bg-slate-50'
            }`}
          >
            <i className="fas fa-calculator"></i>
            <span>Tính Thủ Công</span>
          </button>
          <button
            onClick={() => setActiveTab('ai')}
            className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all duration-200 flex items-center justify-center space-x-2 ${
              activeTab === 'ai' 
                ? 'bg-indigo-100 text-indigo-700 shadow-inner' 
                : 'text-slate-500 hover:bg-slate-50'
            }`}
          >
            <i className="fas fa-robot"></i>
            <span>AI Thông Minh</span>
          </button>
        </div>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Calculator Area */}
          <div className="lg:col-span-7 space-y-6">
            {activeTab === 'manual' ? (
              <ManualCalculator onResult={addToHistory} />
            ) : (
              <AISmartCalculator onResult={addToHistory} />
            )}
          </div>

          {/* History Area */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden sticky top-6">
              <div className="p-4 border-bottom border-slate-100 bg-slate-50 flex items-center justify-between">
                <h2 className="font-semibold text-slate-700 flex items-center space-x-2">
                  <i className="fas fa-history text-slate-400"></i>
                  <span>Lịch Sử Gần Đây</span>
                </h2>
                {history.length > 0 && (
                  <button 
                    onClick={clearHistory}
                    className="text-xs text-red-500 hover:text-red-600 font-medium"
                  >
                    Xóa hết
                  </button>
                )}
              </div>
              <div className="max-h-[600px] overflow-y-auto">
                <HistoryList items={history} />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-6 border-t border-slate-200 bg-white text-center text-slate-400 text-sm">
        <p>&copy; 2024 SmartSum. Được phát triển bởi AI Expert.</p>
      </footer>
    </div>
  );
};

export default App;
