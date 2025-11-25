import React from 'react';
import { Icons } from './Icons';

export const CommonFixesTab: React.FC = () => {
  const fixes = [
    {
      title: "清除浏览器缓存",
      icon: Icons.Refresh,
      desc: "旧的缓存文件可能导致网页显示错乱或加载失败。",
      steps: ["按 Ctrl + Shift + Delete (Mac: Cmd + Shift + Delete)", "选择 '清除缓存图片和文件'", "刷新页面"]
    },
    {
      title: "禁用广告拦截插件",
      icon: Icons.Alert,
      desc: "某些去广告插件(AdBlock)可能会误杀正常网页内容。",
      steps: ["在浏览器右上角找到插件图标", "选择 '在此网站暂停拦截'", "刷新页面查看是否恢复"]
    },
    {
      title: "检查 Flash/WebGL",
      icon: Icons.System,
      desc: "现代浏览器已不再支持 Flash。如果网站提示需要 Flash，通常需要使用专用浏览器或联系网站管理员。",
      steps: ["如果是老旧网站(如政府、学校旧系统)，尝试使用 IE 模式或 360 浏览器的'兼容模式'", "确认显卡驱动已更新"]
    },
    {
      title: "检查网络代理/VPN",
      icon: Icons.Globe,
      desc: "代理软件可能会导致部分静态资源(图片、JS)加载失败。",
      steps: ["关闭 VPN 或代理软件", "检查系统代理设置是否被篡改", "尝试用手机热点测试"]
    }
  ];

  return (
    <div className="space-y-6">
       <div className="bg-blue-50 border border-blue-100 p-6 rounded-2xl">
          <h2 className="text-blue-800 font-bold text-lg mb-2">为什么我看不到？</h2>
          <p className="text-blue-700/80 text-sm">
            随着技术发展，"需要安装插件"的情况越来越少。现在大部分问题通常是由于缓存冲突、网络拦截或者浏览器版本过旧导致的。
          </p>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
         {fixes.map((fix, idx) => (
           <div key={idx} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
             <div className="flex items-center gap-3 mb-3">
               <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
                  <fix.icon size={20} />
               </div>
               <h3 className="font-semibold text-slate-800">{fix.title}</h3>
             </div>
             <p className="text-sm text-slate-500 mb-4 h-10">{fix.desc}</p>
             <div className="bg-slate-50 p-3 rounded-xl">
               <div className="text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">操作步骤</div>
               <ul className="space-y-1">
                 {fix.steps.map((step, sIdx) => (
                   <li key={sIdx} className="text-sm text-slate-700 flex items-start gap-2">
                     <span className="text-blue-500 mt-0.5">•</span>
                     {step}
                   </li>
                 ))}
               </ul>
             </div>
           </div>
         ))}
       </div>
    </div>
  );
};
