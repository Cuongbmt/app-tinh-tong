
import React from 'react';
import { CalculationResult } from '../types';

interface Props {
  items: CalculationResult[];
}

const HistoryList: React.FC<Props> = ({ items }) => {
  if (items.length === 0) {
    return (
      <div className="py-20 text-center px-4">
        <div className="text-slate-200 mb-4">
          <i className="fas fa-calculator text-6xl"></i>
        </div>
        <p className="text-slate-400 text-sm">Chưa có tính toán nào gần đây.</p>
        <p className="text-slate-300 text-xs mt-1">Bắt đầu tính tổng ngay thôi!</p>
      </div>
    );
  }

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('vi-VN').format(num);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="divide-y divide-slate-100">
      {items.map((item) => (
        <div key={item.id} className="p-4 hover:bg-slate-50 transition-colors group">
          <div className="flex justify-between items-start mb-1">
            <div className="flex items-center space-x-2">
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-tighter ${
                item.type === 'ai' ? 'bg-purple-100 text-purple-600' : 'bg-blue-100 text-blue-600'
              }`}>
                {item.type === 'ai' ? 'AI' : 'Thủ công'}
              </span>
              <span className="text-slate-400 text-[10px]">{formatTime(item.timestamp)}</span>
            </div>
            <div className="text-lg font-bold text-indigo-600">
              {formatNumber(item.result)}
            </div>
          </div>
          
          <p className="text-xs text-slate-500 line-clamp-1 mb-2 italic">
            "{item.input}"
          </p>

          {item.items && item.items.length > 0 && (
            <div className="bg-slate-100 rounded-lg p-2 mt-2 space-y-1">
              {item.items.map((detail, idx) => (
                <div key={idx} className="flex justify-between text-[10px] text-slate-600">
                  <span className="truncate mr-4">• {detail.name}</span>
                  <span className="font-medium shrink-0">{formatNumber(detail.value)}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default HistoryList;
