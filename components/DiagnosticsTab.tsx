import React, { useEffect, useState } from 'react';
import { Icons } from './Icons';
import { SystemInfo } from '../types';

export const DiagnosticsTab: React.FC = () => {
  const [info, setInfo] = useState<SystemInfo | null>(null);

  useEffect(() => {
    // Basic browser checks
    const getSystemInfo = () => {
      const n = navigator;
      const w = window;
      
      setInfo({
        browser: getBrowserName(n.userAgent),
        online: n.onLine,
        screenResolution: `${w.screen.width} x ${w.screen.height}`,
        cookiesEnabled: n.cookieEnabled,
        userAgent: n.userAgent,
        platform: n.platform,
        language: n.language
      });
    };

    getSystemInfo();
    window.addEventListener('online', getSystemInfo);
    window.addEventListener('offline', getSystemInfo);

    return () => {
        window.removeEventListener('online', getSystemInfo);
        window.removeEventListener('offline', getSystemInfo);
    }
  }, []);

  const getBrowserName = (ua: string) => {
    if (ua.includes("Firefox")) return "Mozilla Firefox";
    if (ua.includes("SamsungBrowser")) return "Samsung Internet";
    if (ua.includes("Opera") || ua.includes("OPR")) return "Opera";
    if (ua.includes("Trident")) return "Internet Explorer";
    if (ua.includes("Edge")) return "Microsoft Edge";
    if (ua.includes("Chrome")) return "Google Chrome";
    if (ua.includes("Safari")) return "Apple Safari";
    return "Unknown Browser";
  };

  if (!info) return <div className="p-8 text-center">正在分析系统环境...</div>;

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
        <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
          <Icons.System className="text-blue-600" />
          环境检测报告
        </h2>
        <p className="text-slate-500 text-sm mb-6">
          很多时候，"显示不了" 是因为网络连接、浏览器设置或者缓存问题导致的。
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            <StatusCard 
                label="网络连接状态" 
                value={info.online ? "在线 (Online)" : "离线 (Offline)"} 
                isGood={info.online}
                icon={info.online ? Icons.Online : Icons.Offline}
            />

            <StatusCard 
                label="浏览器 Cookies" 
                value={info.cookiesEnabled ? "已启用 (Enabled)" : "已禁用 (Disabled)"} 
                isGood={info.cookiesEnabled}
                icon={Icons.Browser}
                note={!info.cookiesEnabled ? "许多网站需要开启 Cookie 才能正常显示。" : ""}
            />

            <StatusCard 
                label="屏幕分辨率" 
                value={info.screenResolution} 
                isGood={true}
                icon={Icons.Monitor}
            />

            <StatusCard 
                label="检测到的浏览器" 
                value={info.browser} 
                isGood={true}
                icon={Icons.Browser}
            />
        </div>
      </div>

      <div className="bg-slate-100 rounded-xl p-4 text-xs font-mono text-slate-500 break-all">
        <strong>User Agent:</strong> {info.userAgent}
      </div>
    </div>
  );
};

const StatusCard: React.FC<{ label: string; value: string; isGood: boolean; icon: any; note?: string }> = ({ label, value, isGood, icon: Icon, note }) => (
    <div className={`p-4 rounded-xl border ${isGood ? 'bg-emerald-50 border-emerald-100' : 'bg-red-50 border-red-100'} flex items-start justify-between`}>
        <div>
            <div className="text-xs uppercase tracking-wide text-slate-500 mb-1">{label}</div>
            <div className={`font-semibold text-lg ${isGood ? 'text-emerald-700' : 'text-red-700'}`}>{value}</div>
            {note && <div className="text-xs text-red-600 mt-1">{note}</div>}
        </div>
        <div className={`p-2 rounded-lg ${isGood ? 'bg-emerald-200/50 text-emerald-600' : 'bg-red-200/50 text-red-600'}`}>
            <Icon size={20} />
        </div>
    </div>
);
