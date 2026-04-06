

import React from "react";

const InsightCard = ({ icon, title, value, subtitle, color }) => {
  return (
    <div
      className="group relative rounded-xl overflow-hidden 
      bg-[#020617] border border-white/10
      transition-all duration-300 ease-out
      hover:-translate-y-2 hover:scale-[1.02]
      hover:shadow-xl hover:shadow-cyan-500/20 hover:border-cyan-400/40
      p-5 h-44 flex flex-col justify-between"
    >
      {/* 🔥 Glow Overlay */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-300 
        bg-gradient-to-br from-cyan-500/10 via-transparent to-blue-500/10 pointer-events-none" />

      {/* ✨ Shine Effect */}
      <div className="absolute -left-1/2 top-0 w-1/2 h-full 
        bg-gradient-to-r from-transparent via-white/10 to-transparent
        skew-x-[-20deg] opacity-0 group-hover:opacity-100 
        group-hover:animate-[shine_0.8s_linear] pointer-events-none" />

      {/* Top Gradient Line */}
      <div className="absolute top-0 left-0 w-full h-[2px] 
        bg-gradient-to-r from-blue-500 via-cyan-400 to-green-400" />

      {/* 🔝 Top Row */}
      <div className="flex items-center gap-3 z-10">
        
        {/* 🔥 Icon with hover animation */}
        <div
          className="w-10 h-10 flex items-center justify-center rounded-lg 
          bg-gradient-to-br from-blue-500/80 to-cyan-400/80 text-white
          transition-all duration-300
          group-hover:scale-110 "
        >
          {icon}
        </div>

        <p className="text-large tracking-widest text-gray-400 uppercase 
          group-hover:text-cyan-300 transition">
          {title}
        </p>
      </div>

      {/* 🔥 Main Content */}
      <div className="mt-3 space-y-1 z-10">
        
        {/* BIG VALUE */}
        <p className={`text-3xl font-bold transition-all duration-300 group-hover:scale-105 ${color}`}>
          {subtitle}
        </p>

        {/* DESCRIPTION */}
        <p className="text-s text-gray-400 leading-snug break-words 
          group-hover:text-gray-300 transition">
          {value}
        </p>

      </div>
    </div>
  );
};

export default InsightCard;