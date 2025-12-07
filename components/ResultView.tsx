import React from 'react';
import { AnalysisReport } from '../types';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { Share2, RefreshCw, Sparkles, ShieldCheck } from 'lucide-react';

interface ResultViewProps {
  report: AnalysisReport;
  onReset: () => void;
}

const ResultView: React.FC<ResultViewProps> = ({ report, onReset }) => {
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
            <button className="flex-1 py-3 px-4 rounded-lg bg-mystic-gold text-black font-bold hover:bg-yellow-500 transition-colors flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(212,175,55,0.3)]">
              <Share2 size={18} />
              <span>保存结果</span>
            </button>
          </div>
        </div>

      </div>
      
      <footer className="mt-12 text-center text-slate-600 text-[10px] max-w-md">
        <p>免责声明：本分析报告由AI基于面部几何特征与传统面相学数据库生成。内容仅供娱乐参考，不作为人生决策依据。</p>
      </footer>
    </div>
  );
};

export default ResultView;