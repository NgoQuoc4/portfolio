'use client';

import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';

type Mood = 'happy' | 'coding' | 'love';

const MOOD_LABELS: Record<Mood, { label: string; bubble: string }> = {
  happy: { label: 'Vui vẻ', bubble: 'Xin chào! Sẵn sàng code cùng bạn ✨' },
  coding: { label: 'Đang code', bubble: 'Building clean UI & fast APIs...' },
  love: { label: 'Yêu thích', bubble: 'Chú trọng từng chi tiết UX 💖' },
};

export const Cute3DBot: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [mood, setMood] = useState<Mood>('happy');

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -ny * 22, y: nx * 26 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const cycleMood = () => {
    setMood((prev) => (prev === 'happy' ? 'coding' : prev === 'coding' ? 'love' : 'happy'));
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={cycleMood}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          cycleMood();
        }
      }}
      aria-label="Mô hình 3D nhân vật dễ thương tương tác"
      className="relative w-full h-[360px] sm:h-[420px] lg:h-[460px] rounded-3xl bg-gradient-to-br from-surface-2 via-surface-1 to-pink-500/10 border border-border shadow-float overflow-hidden flex flex-col items-center justify-center select-none cursor-pointer group"
      style={{ perspective: '1000px' }}
    >
      {/* Background Soft Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-16 w-64 h-64 rounded-full bg-pink-500/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-purple-500/15 blur-3xl"
      />

      {/* Subtle 3D Grid Floor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 h-32 opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(244,114,182,0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(244,114,182,0.25) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          transform: 'rotateX(65deg) translateY(30px)',
          transformOrigin: 'bottom center',
        }}
      />

      {/* Speech Bubble */}
      <motion.div
        key={mood}
        initial={{ opacity: 0, y: 6, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.25 }}
        className="relative z-20 mb-4 px-4 py-1.5 rounded-full bg-surface-1/90 backdrop-blur-md border border-border shadow-sm text-xs font-mono text-ink flex items-center gap-2"
      >
        <span className="w-2 h-2 rounded-full bg-pink-500 animate-pulse" />
        <span>{MOOD_LABELS[mood].bubble}</span>
      </motion.div>

      {/* 3D Interactive Stage */}
      <motion.div
        animate={{
          rotateX: tilt.x,
          rotateY: tilt.y,
        }}
        transition={{ type: 'spring', stiffness: 180, damping: 18 }}
        className="relative flex flex-col items-center justify-center"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Floating 3D Orbiting Badges */}
        <motion.div
          animate={{ y: [-6, 6, -6] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -left-24 -top-6 px-3 py-1.5 rounded-2xl bg-surface-1/95 border border-border shadow-md font-mono text-xs font-bold text-pink-500"
          style={{ transform: 'translateZ(55px) rotateZ(-8deg)' }}
        >
          &lt;/&gt;
        </motion.div>

        <motion.div
          animate={{ y: [6, -6, 6] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -right-24 -top-2 px-3 py-1.5 rounded-2xl bg-surface-1/95 border border-border shadow-md font-mono text-xs font-bold text-purple-500"
          style={{ transform: 'translateZ(65px) rotateZ(10deg)' }}
        >
          UI / UX
        </motion.div>

        <motion.div
          animate={{ y: [-5, 5, -5] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -right-20 bottom-6 px-2.5 py-1.5 rounded-2xl bg-surface-1/95 border border-border shadow-md text-sm"
          style={{ transform: 'translateZ(50px) rotateZ(-6deg)' }}
        >
          ☕
        </motion.div>

        {/* Cute Floating 3D Character */}
        <motion.div
          animate={{ y: [-8, 8, -8] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="relative flex flex-col items-center"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Antenna */}
          <div
            className="flex flex-col items-center -mb-1"
            style={{ transform: 'translateZ(25px)' }}
          >
            <div className="w-4 h-4 rounded-full bg-gradient-to-tr from-pink-500 to-rose-400 shadow-[0_0_16px_rgba(244,114,182,0.8)] animate-pulse" />
            <div className="w-1.5 h-5 rounded-full bg-slate-400 dark:bg-slate-500" />
          </div>

          {/* 3D Head */}
          <div
            className="relative w-44 h-36 sm:w-48 sm:h-40 rounded-[44px] bg-gradient-to-b from-white via-slate-100 to-slate-200 dark:from-slate-700 dark:via-slate-800 dark:to-slate-900 border-2 border-white/80 dark:border-slate-600/80 shadow-[0_24px_40px_-12px_rgba(0,0,0,0.28),inset_0_-8px_16px_rgba(0,0,0,0.08)] flex items-center justify-center"
            style={{ transform: 'translateZ(30px)', transformStyle: 'preserve-3d' }}
          >
            {/* Left & Right 3D Headphones / Ears */}
            <div
              className="absolute -left-4 w-7 h-16 rounded-2xl bg-gradient-to-b from-pink-400 to-purple-500 border-2 border-white/60 shadow-md"
              style={{ transform: 'translateZ(-8px)' }}
            />
            <div
              className="absolute -right-4 w-7 h-16 rounded-2xl bg-gradient-to-b from-pink-400 to-purple-500 border-2 border-white/60 shadow-md"
              style={{ transform: 'translateZ(-8px)' }}
            />

            {/* Glossy Dark Visor Screen */}
            <div
              className="w-36 h-24 sm:w-40 sm:h-26 rounded-[28px] bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-700/80 shadow-[inset_0_4px_14px_rgba(0,0,0,0.7)] flex flex-col items-center justify-center relative overflow-hidden"
              style={{ transform: 'translateZ(14px)' }}
            >
              {/* Screen Gloss */}
              <div className="absolute -top-6 -left-6 w-28 h-16 rounded-full bg-white/10 rotate-[-18deg] pointer-events-none" />

              {/* Eyes */}
              {mood === 'happy' && (
                <div className="flex items-center gap-7">
                  <motion.div
                    animate={{ scaleY: [1, 0.15, 1] }}
                    transition={{ duration: 3.5, repeat: Infinity, repeatDelay: 2.5 }}
                    className="w-5 h-7 rounded-full bg-gradient-to-b from-cyan-300 to-sky-400 shadow-[0_0_14px_rgba(56,189,248,0.85)]"
                  />
                  <motion.div
                    animate={{ scaleY: [1, 0.15, 1] }}
                    transition={{ duration: 3.5, repeat: Infinity, repeatDelay: 2.5 }}
                    className="w-5 h-7 rounded-full bg-gradient-to-b from-cyan-300 to-sky-400 shadow-[0_0_14px_rgba(56,189,248,0.85)]"
                  />
                </div>
              )}

              {mood === 'coding' && (
                <div className="flex items-center gap-6 font-mono font-black text-2xl text-emerald-400 drop-shadow-[0_0_10px_rgba(52,211,153,0.8)]">
                  <span>&gt;</span>
                  <span>&lt;</span>
                </div>
              )}

              {mood === 'love' && (
                <div className="flex items-center gap-6 text-2xl text-pink-400 drop-shadow-[0_0_12px_rgba(244,114,182,0.9)]">
                  <span>♥</span>
                  <span>♥</span>
                </div>
              )}

              {/* Cute Smile + Blush Cheeks */}
              <div className="flex items-center gap-5 mt-2">
                <span className="w-3.5 h-2 rounded-full bg-pink-400/50 blur-[1px]" />
                <span className="w-4 h-2 border-b-2 border-cyan-300/90 rounded-b-full" />
                <span className="w-3.5 h-2 rounded-full bg-pink-400/50 blur-[1px]" />
              </div>
            </div>
          </div>

          {/* 3D Chubby Body */}
          <div
            className="relative -mt-2 w-28 h-20 rounded-b-[34px] rounded-t-2xl bg-gradient-to-b from-slate-100 to-slate-300 dark:from-slate-700 dark:to-slate-900 border-2 border-white/70 dark:border-slate-600/70 shadow-lg flex items-center justify-center"
            style={{ transform: 'translateZ(18px)' }}
          >
            {/* Chest Core */}
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-500 to-purple-500 shadow-[0_0_15px_rgba(244,114,182,0.65)] flex items-center justify-center text-white text-xs font-black">
              Q
            </div>

            {/* Cute Waving Arms */}
            <motion.div
              animate={{ rotate: [0, -18, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -left-5 top-2 w-5 h-12 rounded-full bg-gradient-to-b from-slate-200 to-slate-300 dark:from-slate-600 dark:to-slate-800 border border-white/60 dark:border-slate-500/60 origin-top shadow-sm"
            />
            <motion.div
              animate={{ rotate: [0, 22, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -right-5 top-2 w-5 h-12 rounded-full bg-gradient-to-b from-slate-200 to-slate-300 dark:from-slate-600 dark:to-slate-800 border border-white/60 dark:border-slate-500/60 origin-top shadow-sm"
            />
          </div>
        </motion.div>

        {/* Soft Floating Shadow Beneath */}
        <motion.div
          animate={{ scale: [0.9, 1.05, 0.9], opacity: [0.35, 0.2, 0.35] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="mt-5 w-32 h-5 rounded-full bg-black/30 dark:bg-black/60 blur-md"
          style={{ transform: 'rotateX(75deg)' }}
        />
      </motion.div>

      {/* Bottom Interactive Hint */}
      <div className="absolute bottom-4 inset-x-0 flex items-center justify-center pointer-events-none">
        <span className="px-3 py-1 rounded-full bg-surface-1/80 backdrop-blur-sm border border-border font-mono text-[10px] text-ink-muted">
          Di chuột để xoay 3D · Bấm vào để đổi biểu cảm ({MOOD_LABELS[mood].label})
        </span>
      </div>
    </div>
  );
};
