import React from 'react';

const UwU = ({ size = "text-5xl md:text-6xl" }) => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-900/40 hover:bg-zinc-900/80 transition-all duration-700 group cursor-default">
        <span className={`uwu-text ${size} font-mono font-bold text-white transition-colors duration-500 select-none`}></span>
        <p className="mt-6 text-xs md:text-sm font-mono text-white transition-colors duration-500 opacity-50 group-hover:opacity-100">
            Still working on the showcase video sowwy.
        </p>
    </div>
  );
};

export default UwU;
