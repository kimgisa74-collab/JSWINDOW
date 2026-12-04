import React, { useState, useEffect } from 'react';
import { WINDOW_PROCESS_STEPS, GLASS_PROCESS_STEPS } from '../data/mockData';
import { ProcessStep, MainNavId } from '../types';
import {
  Factory,
  Layers,
  CheckCircle2,
  Cpu,
  ShieldCheck,
  ArrowRight
} from 'lucide-react';

interface FabricationProcessSectionProps {
  initialType?: 'window' | 'glass';
  setActiveNav: (nav: MainNavId) => void;
  onOpenSurveyModal: () => void;
}

export const FabricationProcessSection: React.FC<FabricationProcessSectionProps> = ({
  initialType = 'window',
  setActiveNav,
  onOpenSurveyModal
}) => {
  const [processType, setProcessType] = useState<'window' | 'glass'>(initialType);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);

  useEffect(() => {
    setProcessType(initialType);
    setActiveStepIndex(0);
  }, [initialType]);

  const steps: ProcessStep[] = processType === 'window' ? WINDOW_PROCESS_STEPS : GLASS_PROCESS_STEPS;
  const currentStep = steps[activeStepIndex] || steps[0];

  return (
    <div className="py-4 bg-transparent">
      <div className="w-full px-4 space-y-5">
        {/* Header */}
        <div className="space-y-3">
          <div className="text-left space-y-1">
            <span className="text-[11px] font-bold text-amber-200 tracking-wider uppercase block">
              AUTOMATED PRODUCTION SYSTEM
            </span>
            <h2 className="text-xl font-extrabold text-white tracking-tight leading-snug">
              {processType === 'window' ? 'LX 정품 창호 제작과정 (7단계)' : 'TPS 아르곤 복층유리 가공과정 (6단계)'}
            </h2>
            <p className="text-xs text-white/85 leading-relaxed">
              화성 본사 직영공장의 최첨단 컴퓨터 수치제어(CNC) 자동화 라인에서 한 치의 오차 없이 무결점으로 제작됩니다.
            </p>
          </div>

          {/* Full-Width Segmented Toggle */}
          <div className="flex w-full p-1 bg-black/20 rounded-2xl">
            <button
              onClick={() => {
                setProcessType('window');
                setActiveStepIndex(0);
              }}
              className={`flex-1 py-2.5 px-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 whitespace-nowrap min-h-[42px] ${
                processType === 'window'
                  ? 'bg-white text-[#aa2d29] shadow-sm'
                  : 'text-white/85 hover:text-white'
              }`}
            >
              <Factory className="w-3.5 h-3.5 shrink-0" />
              <span>창호 제작 (7단계)</span>
            </button>
            <button
              onClick={() => {
                setProcessType('glass');
                setActiveStepIndex(0);
              }}
              className={`flex-1 py-2.5 px-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 whitespace-nowrap min-h-[42px] ${
                processType === 'glass'
                  ? 'bg-white text-[#aa2d29] shadow-sm'
                  : 'text-white/85 hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5 shrink-0" />
              <span>복층유리 (6단계)</span>
            </button>
          </div>
        </div>

        {/* Interactive Step Navigator (2-Column Mobile Grid) */}
        <div className="grid grid-cols-2 gap-2">
          {steps.map((st, idx) => {
            const isSelected = activeStepIndex === idx;
            return (
              <button
                key={st.step}
                onClick={() => setActiveStepIndex(idx)}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer min-h-[54px] ${
                  isSelected
                    ? 'bg-[#004b97] text-white border-[#004b97] shadow-sm ring-2 ring-blue-500/20'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <span className={`text-[10px] font-mono font-bold block ${isSelected ? 'text-sky-300' : 'text-slate-400'}`}>
                  {st.title}
                </span>
                <span className="text-xs font-bold block truncate mt-0.5">
                  {st.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Step Deep Dive Showcase Card (Single Column) */}
        <div className="bg-white rounded-3xl p-4 border border-slate-200 shadow-sm space-y-4">
          {/* Visual Blueprint Diagram Area */}
          <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-[#071d3a] rounded-2xl p-5 text-white aspect-[16/10] flex flex-col justify-between border border-slate-800 relative overflow-hidden">
            <div className="flex items-center justify-between text-xs">
              <span className="bg-sky-500/20 text-sky-300 px-2.5 py-0.5 rounded-full border border-sky-400/30 font-mono font-bold text-[11px]">
                {currentStep.title}
              </span>
              <span className="text-slate-400 font-mono text-[11px] tabular-nums">
                STEP {currentStep.step} / {steps.length}
              </span>
            </div>

            <div className="my-auto text-center space-y-2 py-2">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
                {processType === 'window' ? (
                  <Factory className="w-7 h-7 text-sky-400" />
                ) : (
                  <Layers className="w-7 h-7 text-amber-400" />
                )}
              </div>
              <h4 className="text-base font-bold text-white tracking-tight">
                {currentStep.name}
              </h4>
              <span className="text-[11px] text-sky-200/90 block truncate">
                적용 설비: {currentStep.equipment}
              </span>
            </div>

            <div className="flex items-center justify-between text-[10px] text-slate-400 border-t border-slate-800 pt-2.5">
              <span className="tabular-nums">정밀 공차 ±0.2mm 보장</span>
              <span className="text-emerald-400 flex items-center gap-1 font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" />
                KS 국가표준 충족
              </span>
            </div>
          </div>

          {/* Detailed Description & Technical Specifications */}
          <div className="space-y-4">
            <div>
              <span className="text-[11px] font-bold text-[#004b97] tracking-wider uppercase block mb-0.5">
                DETAILED SPECIFICATION
              </span>
              <h3 className="text-lg font-black text-slate-900 tracking-tight">
                {currentStep.title}. {currentStep.name}
              </h3>
              <p className="mt-1.5 text-xs font-semibold text-slate-700 leading-relaxed">
                {currentStep.desc}
              </p>
              <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">
                {currentStep.detail}
              </p>
            </div>

            {/* Equipment Card */}
            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex items-start gap-3">
              <div className="p-2 bg-blue-100 text-[#004b97] rounded-lg shrink-0">
                <Cpu className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <span className="text-[11px] text-slate-400 block font-semibold">투입 자동화 장비</span>
                <span className="text-xs font-bold text-slate-900 leading-snug block mt-0.5">
                  {currentStep.equipment}
                </span>
              </div>
            </div>

            {/* Quality Checklist (Single Column) */}
            <div>
              <span className="text-xs font-bold text-slate-800 block mb-2">
                핵심 품질 관리 기준 (Quality Checkpoints)
              </span>
              <div className="space-y-2">
                {currentStep.specs.map((sp, i) => (
                  <div
                    key={i}
                    className="p-3 bg-slate-50/70 rounded-xl border border-slate-200 text-xs text-slate-700 flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span className="font-semibold">{sp}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Prev / Next Step Buttons */}
            <div className="pt-1 flex items-center justify-between gap-2">
              <button
                disabled={activeStepIndex === 0}
                onClick={() => setActiveStepIndex((prev) => Math.max(0, prev - 1))}
                className="px-4 py-2.5 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl disabled:opacity-35 disabled:pointer-events-none cursor-pointer min-h-[44px] whitespace-nowrap"
              >
                ← 이전 공정
              </button>
              <button
                disabled={activeStepIndex === steps.length - 1}
                onClick={() => setActiveStepIndex((prev) => Math.min(steps.length - 1, prev + 1))}
                className="flex-1 px-4 py-2.5 bg-[#004b97] hover:bg-[#003d7c] text-white rounded-xl text-xs font-bold shadow-sm transition-all flex items-center justify-center gap-1.5 disabled:opacity-35 disabled:pointer-events-none cursor-pointer min-h-[44px] whitespace-nowrap"
              >
                <span>다음 공정 보기</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Full Overview List (Single Column) */}
        <div className="space-y-3">
          <h3 className="text-base font-bold text-white">
            {processType === 'window' ? '전체 창호 가공 공정 개요' : '전체 복층유리 가공 공정 개요'}
          </h3>
          <div className="space-y-2.5">
            {steps.map((st, i) => (
              <div
                key={st.step}
                onClick={() => setActiveStepIndex(i)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                  activeStepIndex === i
                    ? 'bg-blue-50/70 border-[#004b97] shadow-xs'
                    : 'bg-white border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] font-mono font-bold text-[#004b97] bg-white px-2 py-0.5 rounded border border-blue-200">
                    {st.title}
                  </span>
                  <span className="text-[11px] text-slate-400 tabular-nums">오차 0.2mm 이내</span>
                </div>
                <h4 className="text-sm font-bold text-slate-900 mb-1">{st.name}</h4>
                <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="bg-slate-900 text-white rounded-2xl p-5 space-y-4">
          <div className="space-y-1 text-left">
            <h4 className="text-base font-bold leading-snug">
              직영 공장에서 직접 제작된 완제품으로 합리적인 시공을 받아보세요
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              화성 본사 직영 가공 설비를 갖춘 JS WINDOW가 10년 무상 A/S를 직접 보증합니다.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => {
                setActiveNav('estimate');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="py-3 px-3 bg-white text-slate-900 font-bold text-xs rounded-xl hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap min-h-[44px]"
            >
              온라인 견적의뢰
            </button>
            <button
              onClick={onOpenSurveyModal}
              className="py-3 px-3 bg-[#004b97] hover:bg-blue-800 text-white font-bold text-xs rounded-xl transition-colors cursor-pointer whitespace-nowrap min-h-[44px]"
            >
              무료 방문실측 신청
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
