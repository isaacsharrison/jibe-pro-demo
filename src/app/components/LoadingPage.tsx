import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';

export function LoadingPage() {
  const [colorIndex, setColorIndex] = useState(0);
  const colors = ['#0076CE', '#008000', '#FF6600']; // Blue, Green, Halloween Orange

  useEffect(() => {
    const interval = setInterval(() => {
      setColorIndex((prev) => (prev + 1) % 3);
    }, 1500);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex-1 ml-0 lg:ml-[198px] min-h-screen bg-[#f5f5f5] flex items-center justify-center">
      <div className="flex flex-col items-center">
        {/* Bouncing dots with rotating circles */}
        <div className="relative mb-10 flex items-center justify-center gap-2" style={{ height: '80px' }}>
          {/* Rotating circles around dots */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <motion.div
              className="absolute w-[80px] h-[80px] rounded-full border-4 border-[#0076CE] opacity-20"
              animate={{ rotate: 360 }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{ borderStyle: 'dashed' }}
            />
            <motion.div
              className="absolute w-[100px] h-[100px] rounded-full border-4 border-[#008000] opacity-20"
              animate={{ rotate: -360 }}
              transition={{
                duration: 12,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{ borderStyle: 'dashed' }}
            />
            <motion.div
              className="absolute w-[120px] h-[120px] rounded-full border-4 border-[#FF6600] opacity-20"
              animate={{ rotate: 360 }}
              transition={{
                duration: 16,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{ borderStyle: 'dashed' }}
            />
          </div>

          <motion.div
            className="w-3 h-3 rounded-full relative z-10"
            style={{ backgroundColor: colors[colorIndex] }}
            animate={{ 
              y: [0, -15, 0, 0],
            }}
            transition={{
              duration: 1.4,
              repeat: Infinity,
              ease: "easeInOut",
              times: [0, 0.32, 0.64, 1],
            }}
          />
          <motion.div
            className="w-3 h-3 rounded-full relative z-10"
            style={{ backgroundColor: colors[colorIndex] }}
            animate={{ 
              y: [0, -15, 0, 0],
            }}
            transition={{
              duration: 1.4,
              repeat: Infinity,
              ease: "easeInOut",
              times: [0, 0.32, 0.64, 1],
              delay: 0.2,
            }}
          />
          <motion.div
            className="w-3 h-3 rounded-full relative z-10"
            style={{ backgroundColor: colors[colorIndex] }}
            animate={{ 
              y: [0, -15, 0, 0],
            }}
            transition={{
              duration: 1.4,
              repeat: Infinity,
              ease: "easeInOut",
              times: [0, 0.32, 0.64, 1],
              delay: 0.4,
            }}
          />
        </div>

        {/* Loading text */}
        <h2 className="text-[32px] text-[#333333] font-normal tracking-tight mb-2">
          Loading Jibe Data
        </h2>
        <p className="text-[14px] text-gray-500 mb-6">Please wait while we fetch your data...</p>

        {/* Progress bar */}
        <div className="w-56 h-1 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-[#0076CE] rounded-full"
            animate={{ x: ['-100%', '200%'] }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ width: '50%' }}
          />
        </div>
      </div>
    </div>
  );
}
