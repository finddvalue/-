import React, { useState } from 'react';
import { Header } from './components/Header';
import { ChatTab } from './components/ChatTab';
import { DiagnosticsTab } from './components/DiagnosticsTab';
import { CommonFixesTab } from './components/CommonFixesTab';
import { AppTab } from './types';
import { Icons } from './components/Icons';

function App() {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.CHAT);

  const renderContent = () => {
    switch (activeTab) {
      case AppTab.CHAT:
        return <ChatTab />;
      case AppTab.DIAGNOSTICS:
        return <DiagnosticsTab />;
      case AppTab.COMMON_FIXES:
        return <CommonFixesTab />;
      default:
        return <ChatTab />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Sidebar Navigation (Desktop) / Top Nav (Mobile) */}
          <nav className="lg:col-span-3">
             <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-2 sticky top-24">
                <ul className="flex flex-row lg:flex-col gap-1 overflow-x-auto lg:overflow-visible">
                  <li>
                    <NavButton 
                      isActive={activeTab === AppTab.CHAT} 
                      onClick={() => setActiveTab(AppTab.CHAT)}
                      icon={Icons.Chat}
                      label="智能诊断 (AI)"
                      desc="描述问题，AI 帮您分析"
                    />
                  </li>
                  <li>
                    <NavButton 
                      isActive={activeTab === AppTab.COMMON_FIXES} 
                      onClick={() => setActiveTab(AppTab.COMMON_FIXES)}
                      icon={Icons.Help}
                      label="常见原因"
                      desc="不需要插件？看看这里"
                    />
                  </li>
                  <li>
                    <NavButton 
                      isActive={activeTab === AppTab.DIAGNOSTICS} 
                      onClick={() => setActiveTab(AppTab.DIAGNOSTICS)}
                      icon={Icons.Tools}
                      label="环境检测"
                      desc="检查浏览器和网络状态"
                    />
                  </li>
                </ul>
             </div>
          </nav>

          {/* Main Content Area */}
          <section className="lg:col-span-9">
             {renderContent()}
          </section>

        </div>
      </main>
    </div>
  );
}

const NavButton: React.FC<{ 
  isActive: boolean; 
  onClick: () => void; 
  icon: any; 
  label: string; 
  desc: string 
}> = ({ isActive, onClick, icon: Icon, label, desc }) => (
  <button
    onClick={onClick}
    className={`w-full text-left flex items-center p-3 rounded-xl transition-all duration-200 whitespace-nowrap lg:whitespace-normal ${
      isActive 
        ? 'bg-blue-50 text-blue-700 ring-1 ring-blue-200 shadow-sm' 
        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
    }`}
  >
    <div className={`w-10 h-10 rounded-lg flex items-center justify-center mr-3 flex-shrink-0 transition-colors ${
        isActive ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500'
    }`}>
      <Icon size={20} />
    </div>
    <div className="hidden sm:block">
      <div className={`font-semibold text-sm ${isActive ? 'text-blue-900' : 'text-slate-800'}`}>{label}</div>
      <div className={`text-xs ${isActive ? 'text-blue-600/80' : 'text-slate-400'}`}>{desc}</div>
    </div>
    {/* Mobile only label */}
    <div className="block sm:hidden font-medium text-sm pr-2">
      {label}
    </div>
  </button>
);

export default App;
