import React from 'react';
import { Icons } from './Icons';

export const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-md">
            <Icons.Monitor size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-800 tracking-tight">显示故障急救中心</h1>
            <p className="text-xs text-slate-500 font-medium">Display Doctor AI</p>
          </div>
        </div>
        <div className="text-sm text-slate-500 hidden sm:block">
          由 Google Gemini 2.5 Flash 驱动
        </div>
      </div>
    </header>
  );
};
