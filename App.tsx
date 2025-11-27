import React, { useState, useEffect, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { Mic, RefreshCcw, Sparkles as SparkleIcon } from 'lucide-react';
import Candle from './components/Candle';
import Sparkles from './components/Sparkles';
import { useBlowDetection } from './hooks/useBlowDetection';

const App: React.FC = () => {
  const [candleLit, setCandleLit] = useState(true);
  const [showWish, setShowWish] = useState(false);
  const [micEnabled, setMicEnabled] = useState(false);
  
  // Audio detection hook
  const { volume, isBlowing, permissionDenied } = useBlowDetection(candleLit && micEnabled, 0.25);

  const extinguishCandle = useCallback(() => {
    if (!candleLit) return;
    
    setCandleLit(false);
    
    // Trigger confetti
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#f472b6', '#fb7185', '#c084fc', '#e879f9', '#ffd700']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#f472b6', '#fb7185', '#c084fc', '#e879f9', '#ffd700']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();

    setTimeout(() => {
      setShowWish(true);
    }, 1000);
  }, [candleLit]);

  // Effect to handle blowing detection
  useEffect(() => {
    if (isBlowing && candleLit) {
      extinguishCandle();
    }
  }, [isBlowing, candleLit, extinguishCandle]);

  const handleManualReset = () => {
    setCandleLit(true);
    setShowWish(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden transition-colors duration-1000 bg-gradient-to-br from-pink-50 via-rose-50 to-purple-50">
      
      {/* Particle System Overlay */}
      <Sparkles isLit={candleLit} />

      {/* Background Decorative Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-[-10%] left-[20%] w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

      <div className="relative z-10 w-full max-w-md flex flex-col items-center gap-8">
        
        {/* Header Text Area */}
        <div className="text-center space-y-4 min-h-[160px] flex flex-col justify-end pb-4">
          {!showWish ? (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
              <h1 className="text-4xl md:text-5xl font-bold text-rose-600 drop-shadow-sm script-font mb-2">
                Make a Wish!
              </h1>
              <p className="text-rose-400 text-lg font-medium tracking-wide">
                Blow into your mic or click the candle
              </p>
            </div>
          ) : (
             <div className="animate-in fade-in zoom-in duration-1000 space-y-2">
               <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-500 via-pink-500 to-purple-600 script-font drop-shadow-sm leading-tight">
                Happy Birthday
              </h1>
              <h2 className="text-4xl md:text-6xl font-bold text-rose-500 script-font tracking-wider">
                Senjuti
              </h2>
             </div>
          )}
        </div>

        {/* Candle Component */}
        <div className="py-4">
          <Candle 
            isLit={candleLit} 
            onExtinguish={extinguishCandle}
            age={16}
          />
        </div>

        {/* Controls / Feedback */}
        <div className="flex flex-col items-center gap-4 min-h-[60px] relative z-20">
          {candleLit && !micEnabled && !permissionDenied && (
            <button
              onClick={() => setMicEnabled(true)}
              className="flex items-center gap-2 px-6 py-3 bg-white/80 backdrop-blur-sm border-2 border-rose-200 text-rose-500 rounded-full hover:bg-rose-50 hover:border-rose-300 transition-all shadow-sm font-semibold group"
            >
              <Mic className="w-5 h-5 group-hover:scale-110 transition-transform" />
              Enable "Blow" Feature
            </button>
          )}

          {candleLit && micEnabled && !permissionDenied && (
            <div className="flex flex-col items-center gap-3 animate-in fade-in slide-in-from-bottom-2">
              <div className="flex items-center gap-2 text-rose-500 text-sm font-semibold bg-white/60 backdrop-blur-md px-4 py-1.5 rounded-full shadow-sm border border-rose-100">
                <Mic className={`w-4 h-4 ${isBlowing ? 'text-green-500 animate-pulse' : 'text-rose-400'}`} />
                {isBlowing ? "Blowing detected!" : "Listening..."}
              </div>
              {/* Volume Visualizer */}
              <div className="w-48 h-1.5 bg-gray-200/50 rounded-full overflow-hidden backdrop-blur-sm">
                <div 
                  className="h-full bg-gradient-to-r from-rose-300 to-purple-400 transition-all duration-75 ease-out shadow-[0_0_10px_rgba(251,113,133,0.5)]"
                  style={{ width: `${Math.min(volume * 400, 100)}%` }}
                ></div>
              </div>
            </div>
          )}

          {permissionDenied && candleLit && (
             <p className="text-rose-400 text-sm bg-white/50 px-3 py-1 rounded-full">Microphone access denied. Click the candle instead!</p>
          )}

          {!candleLit && (
            <button
              onClick={handleManualReset}
              className="flex items-center gap-2 px-6 py-2 text-rose-400 hover:text-rose-600 transition-colors mt-4 text-sm font-medium bg-white/30 rounded-full hover:bg-white/50"
            >
              <RefreshCcw className="w-4 h-4" />
              Relight Candle
            </button>
          )}
        </div>

        {/* Footer/Decoration */}
        <div className="flex gap-4 opacity-60">
          <SparkleIcon className="text-yellow-400 w-5 h-5 animate-pulse" />
          <SparkleIcon className="text-pink-400 w-5 h-5 animate-pulse delay-150" />
          <SparkleIcon className="text-purple-400 w-5 h-5 animate-pulse delay-300" />
        </div>
      </div>
    </div>
  );
};

export default App;