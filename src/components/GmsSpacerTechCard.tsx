import React, { useState } from 'react';
import { GMS_SPACER_DATA } from '../data/mockData';
import { CheckCircle2, Layers, ShieldCheck, ZoomIn, X } from 'lucide-react';

export const GmsSpacerTechCard: React.FC = () => {
  const [zoomOpen, setZoomOpen] = useState(false);

  return (
    <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
      {/* Header Banner */}
      <div className="px-5 sm:px-7 py-5 bg-slate-50/90 border-b border-slate-200 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-black tracking-[0.18em] text-[#004b97] uppercase">
            <Layers className="w-3.5 h-3.5" />
            <span>GLASS SPACER TECHNICAL DATA · G.M.S</span>
          </div>
          <h3 className="text-lg sm:text-2xl font-black text-slate-900 mt-1 tracking-tight">
            {GMS_SPACER_DATA.title}
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            {GMS_SPACER_DATA.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setZoomOpen(true)}
          className="min-h-[38px] px-3.5 rounded-xl bg-white border border-slate-200 hover:border-[#004b97] hover:text-[#004b97] text-slate-800 text-xs font-bold flex items-center gap-1.5 cursor-pointer self-start sm:self-auto shrink-0 transition-colors"
        >
          <ZoomIn className="w-3.5 h-3.5 text-[#004b97]" />
          <span>복합구조 그림 크게 보기</span>
        </button>
      </div>

      <div className="p-5 sm:p-7 space-y-7">
        {/* Top Row: Overview & 6-Layer Structure + Visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-5">
            {/* G.M.S 단열간봉이란? */}
            <div className="space-y-2.5">
              <h4 className="text-sm font-black text-slate-900 flex items-center gap-2">
                <span className="w-2 h-2 rounded-xs bg-[#004b97]" />
                <span>G.M.S 단열간봉이란?</span>
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
                {GMS_SPACER_DATA.overview.map((line) => (
                  <li key={line} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#004b97] shrink-0 mt-0.5" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* G.M.S의 6중 복합 구조 */}
            <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
              <div>
                <h4 className="text-sm font-black text-slate-900 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-xs bg-[#004b97]" />
                  <span>G.M.S의 6중 복합 구조</span>
                </h4>
                <p className="text-xs text-slate-500 mt-1">{GMS_SPACER_DATA.structureDesc}</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {GMS_SPACER_DATA.layers.map((layer) => (
                  <div
                    key={layer.step}
                    className="flex items-center gap-2.5 bg-white px-3 py-2 rounded-xl border border-slate-200/80 text-xs"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#004b97] text-white font-black text-[11px] flex items-center justify-center shrink-0 tabular-nums">
                      {layer.step}
                    </span>
                    <span className="font-bold text-slate-800">{layer.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 6-Layer Composite Structure Diagram Only */}
          <div className="lg:col-span-5">
            <button
              type="button"
              onClick={() => setZoomOpen(true)}
              className="group relative w-full rounded-2xl overflow-hidden border border-slate-200 bg-white block text-left cursor-pointer"
              title="클릭하여 G.M.S 6중 복합 구조 그림 확대 보기"
            >
              <div className="p-4 sm:p-5 bg-white flex items-center justify-center">
                <img
                  src={GMS_SPACER_DATA.image}
                  alt="G.M.S 6중 복합 구조 그림"
                  loading="lazy"
                  className="w-full h-auto object-contain group-hover:scale-[1.02] transition-transform"
                />
              </div>
              <div className="px-3.5 py-2.5 bg-slate-50/90 border-t border-slate-200 flex items-center justify-between text-xs">
                <span className="font-bold text-slate-800">G.M.S 6중 복합 구조 단면도</span>
                <span className="text-[11px] font-bold text-[#004b97] flex items-center gap-1 shrink-0">
                  <ZoomIn className="w-3.5 h-3.5" />
                  확대
                </span>
              </div>
            </button>
          </div>
        </div>

        {/* Comparison Table: 기존 알루미늄 간봉 vs TPS 단열간봉 vs G.M.S 일체형 단열간봉 */}
        <div className="space-y-2.5">
          <h4 className="text-sm font-black text-slate-900 flex items-center gap-2">
            <span className="w-2 h-2 rounded-xs bg-[#004b97]" />
            <span>간봉 성능 / 특징 비교표</span>
          </h4>
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left text-xs border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="py-3 px-4 font-bold w-[16%]">구분</th>
                  <th className="py-3 px-4 font-bold w-[28%]">기존 알루미늄 간봉</th>
                  <th className="py-3 px-4 font-bold w-[24%]">TPS 단열간봉</th>
                  <th className="py-3 px-4 font-extrabold bg-emerald-700 text-white w-[32%]">
                    G.M.S 일체형 단열간봉 (JS윈도우)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80">
                {GMS_SPACER_DATA.comparisonRows.map((row) => (
                  <tr key={row.label} className="hover:bg-slate-50/70">
                    <td className="py-3 px-4 font-extrabold text-slate-800 bg-slate-50/80 whitespace-nowrap">
                      {row.label}
                    </td>
                    <td className="py-3 px-4 text-slate-600">{row.aluminum}</td>
                    <td className="py-3 px-4 text-slate-700 font-medium">{row.tps}</td>
                    <td className="py-3 px-4 bg-emerald-50/50 text-emerald-950 font-extrabold">
                      {row.gms}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 4 Key Advantages */}
        <div className="space-y-2.5">
          <h4 className="text-sm font-black text-slate-900 flex items-center gap-2">
            <span className="w-2 h-2 rounded-xs bg-[#004b97]" />
            <span>JS윈도우 G.M.S 단열간봉의 혁신적인 특장점</span>
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {GMS_SPACER_DATA.advantages.map((adv) => (
              <div
                key={adv.title}
                className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5"
              >
                <div className="flex items-center gap-1.5 text-xs font-black text-[#004b97]">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>{adv.title}</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{adv.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox for Composite Structure Diagram */}
      {zoomOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setZoomOpen(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] flex flex-col overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between shrink-0">
              <span className="text-sm font-extrabold text-slate-900">
                G.M.S 6중 복합 구조 단면도
              </span>
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                className="min-h-[40px] min-w-[40px] flex items-center justify-center text-slate-400 hover:text-slate-700 cursor-pointer"
                aria-label="닫기"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 bg-white overflow-y-auto flex justify-center">
              <img
                src={GMS_SPACER_DATA.image}
                alt="G.M.S 6중 복합 구조 단면도 확대"
                className="w-full h-auto object-contain rounded-xl"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
