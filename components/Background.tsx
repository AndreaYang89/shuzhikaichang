
import React from 'react';

const Background: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#8B0000]">
      {/* Base Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#4A0000] via-[#8B0000] to-[#200000]"></div>
      
      {/* Liquid Metal Gold Waves - SVG Decorations */}
      <svg className="absolute top-0 left-0 w-full h-full opacity-40 blur-sm" viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg">
        <path d="M0 200 Q 250 100 500 200 T 1000 200 V 1000 H 0 Z" fill="url(#goldGradient1)" />
        <path d="M0 400 Q 200 500 400 400 T 800 400 T 1000 450 V 1000 H 0 Z" fill="url(#goldGradient2)" />
        <defs>
          <linearGradient id="goldGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFD700" />
            <stop offset="50%" stopColor="#B8860B" />
            <stop offset="100%" stopColor="#FFD700" />
          </linearGradient>
          <linearGradient id="goldGradient2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#DAA520" />
            <stop offset="50%" stopColor="#FFD700" />
            <stop offset="100%" stopColor="#8B4513" />
          </linearGradient>
        </defs>
      </svg>

      {/* Animated Floating Particles */}
      <div className="absolute inset-0">
        {[...Array(15)].map((_, i) => (
          <div 
            key={i}
            className="absolute rounded-full bg-yellow-400/20 blur-xl animate-pulse"
            style={{
              width: `${Math.random() * 200 + 50}px`,
              height: `${Math.random() * 200 + 50}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${Math.random() * 10 + 5}s`
            }}
          />
        ))}
      </div>

      {/* Noise Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
    </div>
  );
};

export default Background;
