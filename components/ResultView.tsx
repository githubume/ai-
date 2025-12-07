import React, { useState } from 'react';
import { AnalysisReport } from '../types';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { Share2, RefreshCw, Sparkles, ShieldCheck, X, Download } from 'lucide-react';

interface ResultViewProps {
  report: AnalysisReport;
  onReset: () => void;
}

const ResultView: React.FC<ResultViewProps> = ({ report, onReset }) => {
  const [showShareModal, setShowShareModal] = useState(false);

  // Get current URL for QR code, fallback to a demo URL if local
  const currentUrl = window.location.href;
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(currentUrl)}&bgcolor=0f172a&color=d4af37`;

  return (
    <div className="w-full min-h-screen bg-mystic-dark text-white flex flex-col items-center p-4 md:p-8 animate-in fade-in duration-700">
      
      {/* Header */}
      <header className="w-full max-w-2xl flex justify-between items-center mb-8 border-b border-white/10 pb-4">
        <h2 className="text-xl font-serif text-mystic-gold tracking-widest">FACEDAO AI</h2>
        <div className="px-3 py-1 rounded-full border border-green-500/30 bg-green-900/10 text-green-400 text-xs flex items-center gap-1">
          <ShieldCheck size={12} />
          <span>本地计算 · 隐私安全</span>
        </div>
      </header>

      <div className="w-full max-w-2xl grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Left Column: Visuals */}
        <div className="flex flex-col items-center">
          <div className="relative w-full aspect-square max-w-[300px] mb-6">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={report.dimensions}>
                <PolarGrid stroke="#334155" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar
                  name="Destiny"
                  dataKey="A"
                  stroke="#d4af37"
                  strokeWidth={2}
                  fill="#d4af37"
                  fillOpacity={0.3}
                />
              </RadarChart>
            </ResponsiveContainer>
            {/* Score Overlay */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="text-center mt-16">
                 <span className="text-4xl font-serif text-white">{report.score}</span>
                 <p className="text-[10px] text-mystic-blue uppercase tracking-widest">潜能指数</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 justify-center">
            {report.tags.map((tag, i) => (
              <span key={i} className="px-3 py-1 bg-mystic-blue/10 border border-mystic-blue/30 text-mystic-blue text-xs rounded-full">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Right Column: Text */}
        <div className="flex flex-col justify-center space-y-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-serif text-mystic-gold mb-2">{report.title}</h1>
            <div className="h-1 w-20 bg-gradient-to-r from-mystic-gold to-transparent mb-4"></div>
            <p className="text-slate-300 leading-relaxed text-sm md:text-base font-light text-justify">
              {report.description}
            </p>
          </div>

          <div className="bg-slate-900/50 p-4 rounded-r-xl border-l-2 border-mystic-blue">
            <h3 className="text-mystic-blue text-sm font-bold uppercase tracking-wider mb-2 flex items-center gap-2">
              <Sparkles size={14} /> AI 智库建议
            </h3>
            <p className="text-slate-400 text-sm italic">
              "{report.advice}"
            </p>
          </div>

          <div className="flex gap-4 pt-4">
            <button 
              onClick={onReset}
              className="flex-1 py-3 px-4 rounded-lg border border-slate-700 hover:bg-slate-800 text-slate-300 transition-colors flex items-center justify-center gap-2"
            >
              <RefreshCw size={18} />
              <span>重新测算</span>
            </button>
            <button 
              onClick={() => setShowShareModal(true)}
              className="flex-1 py-3 px-4 rounded-lg bg-mystic-gold text-black font-bold hover:bg-yellow-500 transition-colors flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(212,175,55,0.3)]"
            >
              <Share2 size={18} />
              <span>结缘分享</span>
            </button>
          </div>
        </div>
      </div>
      
      <footer className="mt-12 text-center text-slate-600 text-[10px] max-w-md">
        <p>免责声明：本分析报告由AI基于面部几何特征与传统面相学数据库生成。内容仅供娱乐参考，不作为人生决策依据。</p>
      </footer>

      {/* Share Modal (The "Poster") */}
      {showShareModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm animate-in fade-in">
          <div className="relative w-full max-w-sm bg-slate-900 border border-mystic-gold/50 rounded-2xl p-6 shadow-[0_0_50px_rgba(212,175,55,0.2)] flex flex-col items-center text-center">
            
            <button 
              onClick={() => setShowShareModal(false)}
              className="absolute top-4 right-4 text-slate-500 hover:text-white"
            >
              <X size={24} />
            </button>

            <div className="mb-2 text-mystic-gold font-serif text-2xl tracking-widest border-b border-mystic-gold/30 pb-2 w-full">
              FACEDAO AI
            </div>
            
            <div className="my-4 space-y-2">
                <p className="text-slate-400 text-xs uppercase tracking-widest">解码对象</p>
                <p className="text-white font-serif text-xl">有缘人</p>
            </div>

            <div className="flex items-center justify-center w-32 h-32 rounded-full border-4 border-mystic-gold/20 bg-slate-800 mb-6 relative">
                 <div className="text-center">
                     <span className="text-5xl font-serif text-mystic-gold">{report.score}</span>
                     <p className="text-[10px] text-mystic-blue uppercase">潜能分</p>
                 </div>
            </div>

            <div className="space-y-2 mb-6">
                <p className="text-xl text-white font-serif">{report.title}</p>
                <div className="flex flex-wrap justify-center gap-2">
                    {report.tags.slice(0, 3).map(tag => (
                        <span key={tag} className="text-[10px] px-2 py-1 border border-slate-600 rounded text-slate-300">{tag}</span>
                    ))}
                </div>
            </div>

            {/* QR Code Section */}
            <div className="bg-white p-2 rounded-lg mb-4">
                <img src={qrCodeUrl} alt="Scan to Try" className="w-24 h-24" />
            </div>
            
            <p className="text-slate-500 text-[10px] mb-4">
                扫码开启 AI 面相解码
            </p>

            <div className="w-full bg-slate-800/50 rounded-lg p-3 flex items-center justify-center gap-2 text-mystic-blue text-xs animate-pulse">
                <Download size={14} />
                <span>请截图保存，分享至朋友圈</span>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default ResultView;