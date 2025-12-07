import React, { useState, useCallback } from 'react';
import IntroView from './components/IntroView';
import CameraView from './components/CameraView';
import ResultView from './components/ResultView';
import { AppState, Landmark, AnalysisReport } from './types';
import { calculateRatios, generateReport } from './services/analysisEngine';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.INTRO);
  const [report, setReport] = useState<AnalysisReport | null>(null);

  const startApp = () => {
    setAppState(AppState.CAMERA);
  };

  const handleScanComplete = useCallback((landmarks: Landmark[]) => {
    setAppState(AppState.ANALYZING);
    
    // Simulate computing delay for dramatic effect
    setTimeout(() => {
      try {
        const ratios = calculateRatios(landmarks);
        const generatedReport = generateReport(ratios);
        setReport(generatedReport);
        setAppState(AppState.RESULT);
      } catch (e) {
        console.error("Analysis failed", e);
        setAppState(AppState.ERROR);
      }
    }, 1500);
  }, []);

  const resetApp = () => {
    setReport(null);
    setAppState(AppState.INTRO);
  };

  return (
    <div className="w-full min-h-screen bg-black text-white font-sans">
      {appState === AppState.INTRO && <IntroView onStart={startApp} />}
      
      {appState === AppState.CAMERA && (
        <CameraView onScanComplete={handleScanComplete} />
      )}
      
      {appState === AppState.ANALYZING && (
        <div className="flex items-center justify-center min-h-screen flex-col gap-4 bg-black">
          <div className="w-16 h-16 border-4 border-mystic-gold border-t-transparent rounded-full animate-spin"></div>
          <p className="text-mystic-gold font-serif tracking-widest animate-pulse">正在推演命理模型...</p>
        </div>
      )}

      {appState === AppState.RESULT && report && (
        <ResultView report={report} onReset={resetApp} />
      )}
      
      {appState === AppState.ERROR && (
        <div className="flex items-center justify-center min-h-screen flex-col gap-4">
           <p className="text-red-500">未检测到清晰面部，请重试。</p>
           <button onClick={resetApp} className="px-4 py-2 border border-white rounded">返回重试</button>
        </div>
      )}
    </div>
  );
};

export default App;