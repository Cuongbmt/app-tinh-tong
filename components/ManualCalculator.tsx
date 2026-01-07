
import React, { useState } from 'react';
import { CalculationResult } from '../types';

interface Props {
  onResult: (calc: Omit<CalculationResult, 'id' | 'timestamp'>) => void;
}

const ManualCalculator: React.FC<Props> = ({ onResult }) => {
  const [numbers, setNumbers] = useState<string[]>(['', '']);

  const addField = () => setNumbers([...numbers, '']);
  const removeField = (index: number) => {
    if (numbers.length > 2) {
      const newNumbers = [...numbers];
      newNumbers.splice(index, 1);
      setNumbers(newNumbers);
    }
  };

  const updateNumber = (index: number, value: string) => {
    const newNumbers = [...numbers];
    newNumbers[index] = value;
    setNumbers(newNumbers);
  };

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    const validNumbers = numbers.map(n => parseFloat(n)).filter(n => !isNaN(n));
    if (validNumbers.length < 2) return;

    const sum = validNumbers.reduce((acc, curr) => acc + curr, 0);
    onResult({
      type: 'manual',
      input: validNumbers.join(' + '),
      result: sum
    });

    // Reset fields
    setNumbers(['', '']);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
      <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center">
        <span className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center mr-3">
          <i className="fas fa-plus"></i>
        </span>
        Tính Tổng Thủ Công
      </h3>

      <form onSubmit={handleCalculate} className="space-y-4">
        <div className="space-y-3">
          {numbers.map((num, idx) => (
            <div key={idx} className="flex items-center space-x-2 group">
              <div className="flex-grow relative">
                <input
                  type="number"
                  value={num}
                  onChange={(e) => updateNumber(idx, e.target.value)}
                  placeholder={`Số thứ ${idx + 1}`}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none"
                />
              </div>
              {numbers.length > 2 && (
                <button
                  type="button"
                  onClick={() => removeField(idx)}
                  className="p-3 text-slate-400 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                >
                  <i className="fas fa-trash-alt"></i>
                </button>
              )}
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={addField}
          className="w-full py-2 border-2 border-dashed border-slate-200 rounded-xl text-slate-400 hover:border-indigo-300 hover:text-indigo-500 transition-all font-medium text-sm flex items-center justify-center space-x-2"
        >
          <i className="fas fa-plus-circle"></i>
          <span>Thêm số hạng</span>
        </button>

        <button
          type="submit"
          className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 active:scale-[0.98] transition-all flex items-center justify-center space-x-2 mt-6"
        >
          <span>TÍNH TỔNG</span>
          <i className="fas fa-arrow-right"></i>
        </button>
      </form>
    </div>
  );
};

export default ManualCalculator;
