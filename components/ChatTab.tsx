import React, { useState, useRef, useEffect } from 'react';
import { Icons } from './Icons';
import { Message } from '../types';
import { sendMessageToGemini } from '../services/gemini';
import ReactMarkdown from 'react-markdown';

interface ChatTabProps {
  initialPrompt?: string;
}

export const ChatTab: React.FC<ChatTabProps> = ({ initialPrompt }) => {
  const [input, setInput] = useState(initialPrompt || '');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'model',
      text: '你好！我是您的技术支持助手。请问您遇到了什么显示问题？(例如：视频黑屏、网页图片裂开、或者是完全白屏？)',
      timestamp: new Date()
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    // Prepare history for API
    // Filter out internal system messages or errors if any, keep strictly user/model
    const history = messages
        .filter(m => m.id !== 'welcome') // optional: exclude welcome if you want clean state, or keep it
        .map(m => ({
            role: m.role,
            parts: [{ text: m.text }]
        }));

    try {
      const responseText = await sendMessageToGemini(userMsg.text, history);
      
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      console.error("Chat error", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const suggestions = [
    "为什么网页一片空白？",
    "视频只有声音没有图像",
    "是不是需要安装 Flash 插件？",
    "图片显示不出来怎么办？"
  ];

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex w-full ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex max-w-[85%] md:max-w-[75%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'} items-start gap-3`}>
              
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                msg.role === 'user' ? 'bg-blue-600' : 'bg-emerald-500'
              }`}>
                {msg.role === 'user' ? <Icons.User size={16} className="text-white" /> : <Icons.Bot size={16} className="text-white" />}
              </div>

              <div className={`p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                msg.role === 'user' 
                  ? 'bg-blue-600 text-white rounded-tr-none' 
                  : 'bg-slate-100 text-slate-800 rounded-tl-none'
              }`}>
                {msg.role === 'user' ? (
                   msg.text
                ) : (
                  <div className="markdown-content prose prose-sm max-w-none">
                     <ReactMarkdown>{msg.text}</ReactMarkdown>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start w-full">
             <div className="flex flex-row items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center">
                   <Icons.Bot size={16} className="text-white" />
                </div>
                <div className="bg-slate-100 p-4 rounded-2xl rounded-tl-none flex items-center space-x-2">
                  <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
             </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="bg-slate-50 border-t border-slate-200 p-4">
        {messages.length < 3 && (
            <div className="flex flex-wrap gap-2 mb-3">
            {suggestions.map((s) => (
                <button
                key={s}
                onClick={() => setInput(s)}
                className="text-xs bg-white border border-slate-200 text-slate-600 px-3 py-1.5 rounded-full hover:bg-blue-50 hover:border-blue-200 hover:text-blue-600 transition-colors"
                >
                {s}
                </button>
            ))}
            </div>
        )}
        
        <div className="relative flex items-center">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="描述您遇到的问题，例如：'优酷视频看不了'..."
            className="w-full bg-white border border-slate-300 rounded-xl pl-4 pr-12 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none h-14 shadow-sm text-sm"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="absolute right-2 top-2 p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            <Icons.Send size={18} />
          </button>
        </div>
        <p className="text-xs text-slate-400 mt-2 text-center">AI 可能会产生不准确的信息，请以官方技术文档为准。</p>
      </div>
    </div>
  );
};
