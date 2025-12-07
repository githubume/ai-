import React from 'react';
import { Scan, Fingerprint } from 'lucide-react';

interface IntroViewProps {
  onStart: () => void;
}

const IntroView: React.FC<IntroViewProps> = ({ onStart }) => {
  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center bg-mystic-dark overflow-hidden p-6">
      
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-900 via-black to-black opacity-80" />
      <div className="absolute w-[500px] h-[500px] bg-mystic-blue/5 rounded-full blur-3xl animate-pulse-slow"></div>

      <div className="relative z-10 flex flex-col items-center text-center space-y-8 max-w-lg">
        
        {/* Logo/Icon */}
        <div className="relative group cursor-pointer" onClick={onStart}>
          <div className="absolute inset-0 bg-mystic-gold blur-lg opacity-20 group-hover:opacity-40 transition-opacity duration-500 rounded-full"></div>
          <div className="relative w-24 h-24 rounded-full border border-mystic-gold/30 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <Fingerprint className="w-12 h-12 text-mystic-gold" />
          </div>
          <div className="absolute -inset-2 border border-dashed border-mystic-blue/20 rounded-full w-28 h-28 animate-[spin_10s_linear_infinite]"></div>
        </div>

        {/* Text */}
        <div className="space-y-2">
          <h1 className="text-4xl md:text-5xl font-serif text-white tracking-widest">
            FACEDAO <span className="text-mystic-gold">AI</span>
          </h1>
          <p className="text-mystic-blue/60 text-sm font-sans tracking-[0.2em] uppercase">
            古老智慧的数字化演绎
          </p>
        </div>

        <p className="text-slate-400 font-light text-sm md:text-base leading-relaxed">
          运用先进的端侧计算机视觉技术与传统面相学逻辑，解读隐藏在你面部几何特征中的命运密码。
        </p>

        {/* CTA Button */}
        <button 
          onClick={onStart}
          className="group relative px-8 py-4 bg-transparent overflow-hidden rounded-none"
        >
          <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-mystic-blue/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></span>
          <span className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-mystic-blue to-transparent opacity-50"></span>
          <span className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-mystic-blue to-transparent opacity-50"></span>
          
          <div className="flex items-center gap-3 text-mystic-blue font-mono uppercase tracking-widest text-sm group-hover:text-white transition-colors">
            <Scan className="w-4 h-4" />
            开启面相解码
          </div>
        </button>

        <div className="mt-8 text-[10px] text-slate-700">
          *隐私承诺：所有分析均在本地设备运行。<br/> 您的照片绝对不会上传至云端服务器。
        </div>
      </div>
    </div>
  );
};

export default IntroView;