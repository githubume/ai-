import React, { useEffect, useRef, useState, useCallback } from 'react';
import Webcam from 'react-webcam';
import { ScanStatus, Landmark } from '../types';
import { initializeFaceMesh } from '../services/faceMeshService';
import { ScanFace } from 'lucide-react';

interface CameraViewProps {
  onScanComplete: (landmarks: Landmark[]) => void;
}

const CameraView: React.FC<CameraViewProps> = ({ onScanComplete }) => {
  const webcamRef = useRef<Webcam>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [status, setStatus] = useState<ScanStatus>('detecting');
  const [progress, setProgress] = useState(0);

  // Scan progress simulation logic
  const scanProgressRef = useRef(0);
  const processingRef = useRef(false);
  const requestRef = useRef<number>(0);
  const faceMeshRef = useRef<any>(null);

  const onResults = useCallback(
    (results: any) => {
      // Safety checks
      if (!canvasRef.current || !webcamRef.current?.video) {
        return;
      }
      
      const video = webcamRef.current.video;
      if (video.readyState !== 4) return;

      const videoWidth = video.videoWidth;
      const videoHeight = video.videoHeight;
      
      if (videoWidth === 0 || videoHeight === 0) return;

      // Ensure canvas matches video size exactly
      canvasRef.current.width = videoWidth;
      canvasRef.current.height = videoHeight;

      const canvasCtx = canvasRef.current.getContext('2d');
      if (!canvasCtx) return;

      canvasCtx.save();
      canvasCtx.clearRect(0, 0, videoWidth, videoHeight);
      
      // Draw standard cyber grid overlay
      if (results.multiFaceLandmarks && results.multiFaceLandmarks.length > 0) {
        const landmarks = results.multiFaceLandmarks[0];

        // Draw connections (Simplified for aesthetics)
        canvasCtx.globalAlpha = 0.4;
        canvasCtx.strokeStyle = '#00f0ff'; // Cyan
        canvasCtx.lineWidth = 1;
        
        // Draw points - only draw a subset for performance and aesthetics
        for (let i = 0; i < landmarks.length; i += 2) { 
          const point = landmarks[i];
          const x = point.x * videoWidth;
          const y = point.y * videoHeight;
          canvasCtx.beginPath();
          canvasCtx.arc(x, y, 1, 0, 2 * Math.PI);
          canvasCtx.fillStyle = '#00f0ff';
          canvasCtx.fill();
        }

        // Simulating "Locking On"
        if (!processingRef.current) {
            scanProgressRef.current += 1.5; // Slightly slower for realism
            setProgress(Math.min(100, Math.floor(scanProgressRef.current)));
            
            if (scanProgressRef.current >= 100) {
                processingRef.current = true;
                setStatus('locked');
                // Delay to show the "100%" and Locked status
                setTimeout(() => {
                    onScanComplete(landmarks);
                }, 800);
            }
        }
      } else {
        // Reset if lost face
        if (!processingRef.current) {
            scanProgressRef.current = Math.max(0, scanProgressRef.current - 2);
            setProgress(Math.floor(scanProgressRef.current));
        }
      }
      canvasCtx.restore();
    },
    [onScanComplete]
  );

  const detect = useCallback(async () => {
    if (
        webcamRef.current && 
        webcamRef.current.video && 
        webcamRef.current.video.readyState === 4 &&
        faceMeshRef.current
    ) {
        try {
            await faceMeshRef.current.send({ image: webcamRef.current.video });
        } catch (error) {
            // Ignore temporary send errors
            console.warn("FaceMesh send error:", error);
        }
    }
    requestRef.current = requestAnimationFrame(detect);
  }, []);

  useEffect(() => {
    let mounted = true;

    const setup = async () => {
      // Small delay to ensure script is loaded and DOM is ready
      await new Promise(r => setTimeout(r, 100)); 
      
      if (!mounted) return;

      const mesh = initializeFaceMesh(onResults);
      if (mesh) {
        faceMeshRef.current = mesh;
        requestRef.current = requestAnimationFrame(detect);
      } else {
          console.error("Failed to initialize FaceMesh");
          // Optionally handle error state here
      }
    };

    setup();

    return () => {
      mounted = false;
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, [detect, onResults]);

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center bg-black overflow-hidden">
      {/* Container ensures aspect ratio is respected */}
      <div className="relative w-full max-w-lg aspect-[9/16] md:aspect-[3/4] rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,240,255,0.2)] border border-mystic-blue/30">
        <Webcam
          ref={webcamRef}
          className="absolute inset-0 w-full h-full object-cover"
          mirrored={true}
          screenshotFormat="image/jpeg"
          videoConstraints={{
            width: 1280,
            height: 720,
            facingMode: "user"
          }}
        />
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        {/* Cyber UI Overlays */}
        <div className="absolute inset-0 pointer-events-none">
            {/* Scanner Line */}
            <div className={`absolute left-0 right-0 h-1 bg-mystic-gold/50 shadow-[0_0_15px_#d4af37] animate-scan opacity-${status === 'locked' ? '0' : '100'}`} />
            
            {/* Corners */}
            <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-mystic-blue" />
            <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-mystic-blue" />
            <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-mystic-blue" />
            <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-mystic-blue" />

            {/* Status Text */}
            <div className="absolute bottom-10 left-0 right-0 text-center">
                <div className="inline-flex items-center gap-2 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-mystic-blue/20">
                    <ScanFace className={`w-5 h-5 ${status === 'detecting' ? 'text-mystic-blue animate-pulse' : 'text-mystic-gold'}`} />
                    <span className="text-sm font-mono tracking-widest text-mystic-blue uppercase">
                        {status === 'detecting' ? `正在扫描特征... ${progress}%` : '面部特征已锁定'}
                    </span>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default CameraView;