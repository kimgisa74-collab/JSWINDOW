import React from 'react';
import { ActiveTab } from '../types';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Calculator,
  Factory,
  Sparkles,
  PhoneCall,
  Flame,
  Award
} from 'lucide-react';
import { COMPANY_INFO } from '../data/mockData';

interface HeroProps {
  setActiveTab: (tab: ActiveTab) => void;
  onOpenSurveyModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  setActiveTab,
  onOpenSurveyModal
}) => {
  return (
    <div className="relative bg-slate-900 border-b border-slate-200 overflow-hidden text-white">
      {/* User uploaded high-res window photo background */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="/assets/aistudio/image_543783de.png"
          alt="JS WINDOW 프리미엄 발코니창 시공 현장"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/80 to-slate-900/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/40" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 lg:pt-16 lg:pb-24">
        {/* Main 2-Column Split: Headline & Value Proposition on Left, Interactive Before/After on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column (7 cols) */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Top editorial kicker */}
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-50 rounded-full border border-amber-200/60 text-amber-900 text-xs font-bold tracking-wide">
              <span className="w-2 h-2 rounded-full bg-amber-600 animate-pulse" />
              JS WINDOW 화성 직영 제조공장 공식 사이트
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-black text-white tracking-tight leading-[1.15] text-balance drop-shadow-md">
              창호는 집의 <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500">온도와 가치</span>를<br />
              바꿉니다
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-slate-200 leading-relaxed max-w-2xl mx-auto lg:mx-0 text-balance">
              중간 유통 거품을 뺀 <strong className="text-white font-semibold">1,200평 직영 공장 맞춤 제작</strong>과{' '}
              <strong className="text-white font-semibold">외주 없는 100% 본사 직영팀의 당일 완공 시공</strong>.
              살고 계신 집이라도 완벽 보양으로 먼지 없이 하루 만에 쾌적하고 조용한 공간을 선물합니다.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
              <button
                onClick={onOpenSurveyModal}
                className="w-full sm:w-auto px-7 py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98"
              >
                <span>무료 방문실측 신청</span>
                <ArrowRight className="w-4 h-4 text-amber-400" />
              </button>

              <button
                onClick={() => setActiveTab('gallery')}
                className="w-full sm:w-auto px-6 py-3.5 bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm rounded-xl border border-slate-300 shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>시공갤러리 둘러보기</span>
              </button>

              <button
                onClick={() => setActiveTab('quote')}
                className="w-full sm:w-auto px-5 py-3.5 bg-amber-50 hover:bg-amber-100 text-amber-900 font-bold text-sm rounded-xl border border-amber-200 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Calculator className="w-4 h-4 text-amber-700" />
                <span>1초 셀프 견적기</span>
              </button>
            </div>

            {/* Quick Trust Checks */}
            <div className="pt-3 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs text-slate-200">
              <div className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>살면서 시공 가능 (100% 무상 보양)</span>
              </div>
              <div className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>에너지소비효율 1등급 정품 인증</span>
              </div>
              <div className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>10년 무상 A/S 보증서 발급</span>
              </div>
            </div>
          </div>

          {/* Right Column (5 cols): Interactive Focal Preview */}
          <div className="lg:col-span-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-300 px-1">
                <span className="font-bold text-white flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  실제 시공 전·후 인터랙티브 비교 체험
                </span>
                <span className="text-[11px] text-amber-400 font-semibold">
                  슬라이더를 밀어보세요
                </span>
              </div>

              <BeforeAfterSlider
                beforeLabel="시공 전: 노후 알루미늄 샤시"
                afterLabel="시공 후: JS WINDOW 1등급 로이 이중창"
                beforeTitle="외풍·결로 곰팡이·도로 소음 유입"
                afterTitle="외풍 100% 차단 & 실내 소음 38dB 감쇄"
                aspectRatio="aspect-[4/3]"
              />

              <div className="text-center">
                <button
                  onClick={() => setActiveTab('gallery')}
                  className="text-xs text-slate-500 hover:text-slate-900 font-medium inline-flex items-center gap-1 group py-1"
                >
                  <span>아파트·빌라·시스템창호 시공사례 더 보기</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Quantitative Proof Metrics Strip */}
        <div className="mt-14 pt-10 border-t border-slate-200/80 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-4 rounded-xl bg-white/80 border border-slate-200/80 shadow-xs">
            <span className="text-xs text-slate-500 block mb-1">직영 생산 인프라</span>
            <div className="text-2xl sm:text-3xl font-black text-slate-900">
              1,200<span className="text-amber-700 text-lg sm:text-xl font-bold ml-0.5">평</span>
            </div>
            <p className="text-[11px] text-slate-500 mt-0.5">화성 본사 직영 창호 제조공장</p>
          </div>

          <div className="p-4 rounded-xl bg-white/80 border border-slate-200/80 shadow-xs">
            <span className="text-xs text-slate-500 block mb-1">누적 시공 실적</span>
            <div className="text-2xl sm:text-3xl font-black text-slate-900">
              15,000<span className="text-amber-700 text-lg sm:text-xl font-bold ml-0.5">세대+</span>
            </div>
            <p className="text-[11px] text-slate-500 mt-0.5">수도권 및 전국 아파트 완벽 시공</p>
          </div>

          <div className="p-4 rounded-xl bg-white/80 border border-slate-200/80 shadow-xs">
            <span className="text-xs text-slate-500 block mb-1">책임 시공 기간</span>
            <div className="text-2xl sm:text-3xl font-black text-slate-900">
              원데이<span className="text-amber-700 text-lg sm:text-xl font-bold ml-1">1일</span>
            </div>
            <p className="text-[11px] text-slate-500 mt-0.5">아침 철거부터 저녁 완공까지</p>
          </div>

          <div className="p-4 rounded-xl bg-white/80 border border-slate-200/80 shadow-xs">
            <span className="text-xs text-slate-500 block mb-1">공식 품질 보증</span>
            <div className="text-2xl sm:text-3xl font-black text-slate-900">
              10<span className="text-amber-700 text-lg sm:text-xl font-bold ml-0.5">년</span>
            </div>
            <p className="text-[11px] text-slate-500 mt-0.5">본사 직영 무상 A/S 보증서 발급</p>
          </div>
        </div>

        {/* Brand Partner Logos */}
        <div className="mt-12 text-center">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest block mb-4">
            OFFICIAL CERTIFIED PARTNER BRANDS
          </span>
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-12 opacity-80 text-xs sm:text-sm font-bold text-slate-600">
            <span className="hover:text-slate-900 transition-colors">LX하우시스 Z:IN 뷰프레임 정품</span>
            <span className="text-slate-300">·</span>
            <span className="hover:text-slate-900 transition-colors">LX글라스 e-MAX Club 공식 가공</span>
            <span className="text-slate-300">·</span>
            <span className="hover:text-slate-900 transition-colors">Non 실리콘 마감 · 다중챔버 단열</span>
            <span className="text-slate-300">·</span>
            <span className="hover:text-slate-900 transition-colors">ISO 22196 항균 핸들 3대 라인</span>
          </div>
        </div>
      </div>
    </div>
  );
};
