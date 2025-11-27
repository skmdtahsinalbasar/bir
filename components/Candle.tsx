import React from 'react';
import { CandleProps } from '../types';

const Candle: React.FC<CandleProps> = ({ isLit, onExtinguish, age }) => {
  return (
    <div className="relative flex flex-col items-center justify-end h-96 w-full select-none">
      {/* Flame Area */}
      <div className="relative h-24 w-full flex justify-center items-end pb-2">
        <div 
          id="candle-flame"
          className={`
            relative w-8 h-24 rounded-full blur-[2px] transition-all duration-700
            ${isLit ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}
          `}
        >
          {/* Core Flame */}
          <div 
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-16 bg-yellow-200 rounded-full animate-[flicker_0.5s_infinite_alternate]"
            style={{ boxShadow: '0 0 20px 5px rgba(255, 200, 0, 0.6)' }}
          ></div>
          {/* Inner Blue */}
          <div 
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-6 bg-blue-400 rounded-full opacity-70 animate-[flicker_0.3s_infinite_alternate]"
          ></div>
          {/* Outer Glow */}
          <div 
            className="absolute bottom-2 left-1/2 -translate-x-1/2 w-12 h-24 bg-orange-400 rounded-full opacity-40 blur-xl animate-[flicker_0.7s_infinite_alternate]"
          ></div>
        </div>

        {/* Smoke when extinguished */}
        {!isLit && (
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-32 bg-gray-400 opacity-0 animate-[float_2s_ease-out] blur-md transition-opacity duration-1000 delay-100" style={{ opacity: isLit ? 0 : 0.4 }}></div>
        )}
      </div>

      {/* Wick */}
      <div className="w-1.5 h-4 bg-gray-800 rounded-t-sm z-10"></div>

      {/* Candle Body */}
      <div 
        className="
          relative w-32 h-64 
          bg-gradient-to-b from-rose-200 via-rose-300 to-rose-400 
          rounded-xl shadow-2xl 
          flex items-center justify-center
          cursor-pointer
          transform transition-transform hover:scale-[1.02]
        "
        onClick={onExtinguish}
        role="button"
        aria-label="Birthday Candle"
      >
        {/* Wax Drips */}
        <div className="absolute top-0 left-4 w-3 h-12 bg-rose-200 rounded-b-full opacity-80 shadow-sm"></div>
        <div className="absolute top-0 right-6 w-2 h-8 bg-rose-200 rounded-b-full opacity-80 shadow-sm"></div>
        <div className="absolute top-0 left-1/2 w-4 h-6 bg-rose-200 rounded-b-full opacity-80 shadow-sm transform -translate-x-1/2"></div>

        {/* Highlights */}
        <div className="absolute top-4 left-2 w-2 h-56 bg-white opacity-20 rounded-full blur-[1px]"></div>

        {/* Age Label */}
        <div className="relative z-20 w-20 h-20 bg-white/90 rounded-full flex items-center justify-center shadow-inner border-4 border-rose-300 transform rotate-[-5deg]">
          <span className="script-font text-5xl text-rose-500 font-bold">{age}</span>
        </div>
      </div>

      {/* Plate/Base */}
      <div className="w-48 h-6 bg-white rounded-[50%] -mt-3 shadow-xl border-b-4 border-gray-100 z-0"></div>
    </div>
  );
};

export default Candle;