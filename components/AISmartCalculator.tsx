
import React, { useState } from 'react';
import { CalculationResult } from '../types';
import { getSmartSum } from '../services/geminiService';

interface Props {
  onResult: (calc: Omit<CalculationResult, 'id' | 'timestamp'>) => void;
}

const AISmartCalculator: React.FC<Props> = ({ onResult }) => {
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAISubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || loading) return;

    setLoading(true);
    setError(null);
    try {
      const response = await getSmartSum(inputText);
      onResult({
        type: 'ai',
        input: inputText,
        result: response.total,
        items: response.items
      });
      setInputText('');
    } catch (err: any) {
      setError(err.message || 'Có lỗi xảy ra khi gọi AI');
    } finally {
      setLoading(false);
    }
  };

  const examples = [
    "Tôi mua 2 ổ bánh mì 15k, 1 chai nước 5k và gửi xe 3k",
    "Tính tiền đi chợ: thịt 120000, cá 85000, rau 30000",
    "Tháng này nợ 2.5tr, trả được 1.2tr, vay thêm 300k. Tổng nợ?"
  ];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
      <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center">
        <span className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center mr-3">
          <i className="fas fa-magic"></i>
        </span>
        Trí Tuệ Nhân Tạo (Gemini)
      </h3>

      <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-6">
        <p className="text-sm text-blue-700 leading-relaxed">
          <i className="fas fa-info-circle mr-2"></i>
          Nhập văn bản tự nhiên, AI sẽ tự động tìm kiếm các con số và tính tổng giúp bạn.
        </p>
      </div>

      <form onSubmit={handleAISubmit} className="space-y-4">
        <div className="relative">
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Ví dụ: Sáng nay đi cafe hết 45k, ăn sáng 30k, trưa ăn cơm văn phòng 55k..."
            className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none min-h-[140px] resize-none text-slate-700"
          />
          {loading && (
            <div className="absolute inset-0 bg-white/60 flex items-center justify-center rounded-xl backdrop-blur-[1px]">
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                <p className="mt-2 text-sm font-semibold text-indigo-600">Gemini đang tính toán...</p>
              </div>
            </div>
          )}
        </div>

        {error && (
          <p className="text-red-500 text-sm bg-red-50 p-2 rounded-lg border border-red-100">
            <i className="fas fa-exclamation-triangle mr-2"></i>{error}
          </p>
        )}

        <button
          type="submit"
          disabled={!inputText.trim() || loading}
          className={`w-full py-4 rounded-xl font-bold shadow-lg transition-all flex items-center justify-center space-x-2 ${
            !inputText.trim() || loading 
              ? 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none' 
              : 'bg-indigo-600 text-white shadow-indigo-200 hover:bg-indigo-700 active:scale-[0.98]'
          }`}
        >
          <i className="fas fa-paper-plane"></i>
          <span>PHÂN TÍCH & TÍNH TỔNG</span>
        </button>
      </form>

      <div className="mt-8">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Thử gõ các câu như:</p>
        <div className="flex flex-wrap gap-2">
          {examples.map((ex, i) => (
            <button
              key={i}
              onClick={() => setInputText(ex)}
              className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-600 px-3 py-1.5 rounded-full transition-colors border border-slate-200"
            >
              {ex}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AISmartCalculator;
