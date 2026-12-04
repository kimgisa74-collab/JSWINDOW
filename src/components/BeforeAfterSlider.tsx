import React, { useState, useRef, useCallback } from 'react';
import { ArrowLeftRight, CheckCircle2, AlertTriangle, ShieldCheck } from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeLabel?: string;
  afterLabel?: string;
  beforeTitle?: string;
  afterTitle?: string;
  category?: string;
  aspectRatio?: string;
  variant?: 'apartment' | 'system' | 'folding';
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  beforeLabel = '시공 전 (기존 노후 창호)',
  afterLabel = '시공 후 (JS WINDOW 1등급)',
  beforeTitle = '15년 경과 알루미늄 샤시 (외풍·결로·소음)',
  afterTitle = 'JS 고단열 250 이중창 (26mm 로이유리 완벽 차단)',
  aspectRatio = 'aspect-[16/9]',
  variant = 'apartment'
}) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  }, []);

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging && e.buttons !== 1) return;
    handleMove(e.clientX);
  };

  return (
    <div className="relative select-none overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-900 shadow-xl">
      {/* Container */}
      <div
        ref={containerRef}
        className={`relative w-full ${aspectRatio} overflow-hidden cursor-ew-resize`}
        onMouseDown={(e) => {
          setIsDragging(true);
          handleMove(e.clientX);
        }}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
      >
        {/* AFTER View (Background Full) */}
        <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-slate-900 via-slate-800 to-sky-950 flex flex-col justify-between p-6 md:p-10 text-white">
          {/* Architectural Window Illustration - AFTER */}
          <div className="absolute inset-0 opacity-40 pointer-events-none">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
              <defs>
                <linearGradient id="warmLight" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.3" />
                  <stop offset="70%" stopColor="#f59e0b" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="0.1" />
                </linearGradient>
              </defs>
              {/* Modern Grid Windows */}
              <rect x="5%" y="8%" width="90%" height="84%" fill="url(#warmLight)" stroke="#38bdf8" strokeWidth="3" rx="4" />
              <line x1="50%" y1="8%" x2="50%" y2="92%" stroke="#0284c7" strokeWidth="6" />
              <line x1="27%" y1="8%" x2="27%" y2="92%" stroke="#38bdf8" strokeWidth="3" opacity="0.6" />
              <line x1="73%" y1="8%" x2="73%" y2="92%" stroke="#38bdf8" strokeWidth="3" opacity="0.6" />
              <line x1="5%" y1="35%" x2="95%" y2="35%" stroke="#38bdf8" strokeWidth="2" opacity="0.5" />
            </svg>
          </div>

          {/* After Content Overlay */}
          <div className="relative z-10 flex items-start justify-between">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/90 text-white text-xs font-semibold rounded-md shadow-sm backdrop-blur-md">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {afterLabel}
            </span>
            <div className="hidden sm:flex items-center gap-2 text-xs font-medium text-emerald-300 bg-slate-900/70 px-3 py-1 rounded border border-emerald-500/30">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              에너지소비효율 1등급 공인인증
            </div>
          </div>

          <div className="relative z-10 max-w-md">
            <h4 className="text-lg md:text-2xl font-bold text-white tracking-tight drop-shadow-md">
              {afterTitle}
            </h4>
            <p className="mt-1.5 text-xs md:text-sm text-slate-300 drop-shadow line-clamp-2">
              최첨단 5챔버 구조 + 26mm 더블로이 아르곤가스 충진으로 외풍·소음 0% 실현. 깨끗한 조망과 사계절 쾌적한 실내 온도 유지.
            </p>
          </div>
        </div>

        {/* BEFORE View (Clipped Layer) */}
        <div
          className="absolute inset-y-0 left-0 overflow-hidden bg-gradient-to-br from-neutral-800 via-stone-800 to-zinc-900 text-white"
          style={{ width: `${sliderPosition}%` }}
        >
          <div
            className="absolute inset-y-0 left-0 flex flex-col justify-between p-6 md:p-10"
            style={{ width: containerRef.current?.getBoundingClientRect().width || '100%' }}
          >
            {/* Architectural Window Illustration - BEFORE */}
            <div className="absolute inset-0 opacity-25 pointer-events-none">
              <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                <rect x="5%" y="8%" width="90%" height="84%" fill="#292524" stroke="#78716c" strokeWidth="2" />
                <line x1="50%" y1="8%" x2="50%" y2="92%" stroke="#57534e" strokeWidth="4" />
                {/* Wind / condensation draft indicators */}
                <path d="M 15 25 Q 25 35 35 25 T 55 35" stroke="#a8a29e" strokeWidth="1" fill="none" opacity="0.4" />
                <path d="M 10 65 Q 20 75 30 65 T 50 75" stroke="#a8a29e" strokeWidth="1" fill="none" opacity="0.4" />
              </svg>
            </div>

            {/* Before Content Overlay */}
            <div className="relative z-10 flex items-start justify-between">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-600/90 text-white text-xs font-semibold rounded-md shadow-sm backdrop-blur-md">
                <AlertTriangle className="w-3.5 h-3.5" />
                {beforeLabel}
              </span>
            </div>

            <div className="relative z-10 max-w-md">
              <h4 className="text-lg md:text-2xl font-bold text-stone-200 tracking-tight drop-shadow-md">
                {beforeTitle}
              </h4>
              <p className="mt-1.5 text-xs md:text-sm text-stone-300 drop-shadow line-clamp-2">
                삭아버린 모헤어 틈새로 찬바람과 미세먼지 유입, 심각한 유리 결로 곰팡이와 삐걱거리는 흔들림.
              </p>
            </div>
          </div>
        </div>

        {/* Divider Handle */}
        <div
          className="absolute inset-y-0 z-20 flex items-center justify-center pointer-events-none"
          style={{ left: `${sliderPosition}%` }}
        >
          {/* Vertical Divider Line */}
          <div className="w-0.5 h-full bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)]" />
          {/* Center Circular Button */}
          <div className="absolute w-10 h-10 -ml-5 rounded-full bg-white text-slate-900 shadow-xl border-2 border-slate-900/10 flex items-center justify-center transform active:scale-95 transition-transform">
            <ArrowLeftRight className="w-4 h-4 text-slate-800" />
          </div>
        </div>
      </div>

      {/* Interactive Helper Legend */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-slate-950/95 text-[11px] text-slate-400 border-t border-slate-800">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-amber-500" />
          좌측으로 밀어 시공 전 확인
        </span>
        <span className="text-slate-400 hidden sm:inline">
          마우스나 손가락으로 슬라이더를 좌우로 드래그하세요
        </span>
        <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          우측으로 밀어 시공 후 확인
        </span>
      </div>
    </div>
  );
};
