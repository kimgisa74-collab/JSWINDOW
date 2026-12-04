import React, { useState, useEffect } from 'react';
import { MainNavId, SubMenuId } from '../types';
import {
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Award,
  ArrowRight,
  Factory,
  Layers,
  FileText,
  Sparkles,
  PhoneCall
} from 'lucide-react';
import { COMPANY_INFO } from '../data/mockData';

interface HeroSliderProps {
  setActiveNav: (nav: MainNavId) => void;
  setActiveSubMenu?: (sub: SubMenuId) => void;
  onOpenSurveyModal: () => void;
}

export const HeroSlider: React.FC<HeroSliderProps> = ({
  setActiveNav,
  setActiveSubMenu,
  onOpenSurveyModal
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const [viewCleanImage, setViewCleanImage] = useState(false);

  const slides = [
    {
      id: 0,
      kicker: 'LX GLASS CERTIFIED HIGH-PERFORMANCE WINDOW',
      title: '자연을 담은 창,\n삶의 품격을 높이는 JS WINDOW',
      subtitle: 'LX글라스 공식 인증 창호 & 고성능 복층유리 직영 제작 가공 전문',
      desc: '철저한 품질 검증을 거친 LX글라스 공식 인증 e-MAX 복층유리와 최첨단 자동화 라인으로 완벽한 방풍·방음·단열 성능을 완성합니다.',
      badge1: 'LX글라스 공식 가공 대리점',
      badge2: '에너지 1등급 공인',
      bgImage: '/assets/aistudio/image_543783de.png',
      imageCaption: 'JS WINDOW 와이드 뷰프레임 발코니창 시공 현장',
      actionNav: 'products' as MainNavId,
      actionText: 'LX글라스 공식 창호 라인업'
    },
    {
      id: 1,
      kicker: 'AUTOMATED SMART FABRICATION INFRASTRUCTURE',
      title: '첨단 자동화 설비로 완성하는\n무결점 창호 & 복층유리',
      subtitle: '화성 본사 직영공장 1,500평 대형 직영 생산 인프라',
      desc: 'CNC 4축 정밀 각도 절단, 4포인트 고온 열융착, 오토 로봇 TPS 단열간봉 아르곤 가스 충진 라인을 자체 가동합니다.',
      badge1: '1,500평 직영 가공공장',
      badge2: '유통 마진 25% 제거 직판',
      bgImage: '/assets/kywindow/cases/case-factory.jpg',
      imageCaption: 'JS WINDOW 1,500평 자동화 직영 가공 공장',
      actionNav: 'process' as MainNavId,
      actionText: '창호·유리 제작공정 둘러보기'
    },
    {
      id: 2,
      kicker: '10-YEAR WARRANTY & SAME-DAY INSTALLATION',
      title: '살고 계신 집도 하루 만에!\n10년 품질보증 당일 원데이 시공',
      subtitle: '하청 없는 본사 정규직 시공팀의 1:1 책임 시공',
      desc: '가구·바닥 100% 무상 안심 보양 후 당일 오후 5시 완공. 직영 공장 10년 무상 품질보증서를 공식 발급합니다.',
      badge1: '10년 무상 품질보증',
      badge2: '거주 중 1일 당일완공',
      bgImage: '/assets/aistudio/image_543783de.png',
      imageCaption: 'JS WINDOW 정품 시공 완료 현장',
      actionNav: 'portfolio' as MainNavId,
      actionText: '실제 시공사례 둘러보기'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const slide = slides[currentSlide];

  const handleQuickBox = (nav: MainNavId, sub?: SubMenuId) => {
    setActiveNav(nav);
    if (sub && setActiveSubMenu) {
      setActiveSubMenu(sub);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative bg-white text-slate-900 overflow-hidden border-b border-slate-200">
      {/* Visual Slide Frame with Window Background */}
      <div className="relative min-h-[500px] sm:min-h-[560px] lg:min-h-[640px] flex items-center overflow-hidden">
        {/* Photographic Window Image Cross-fade Background */}
        {slides.map((s, index) => (
          <div
            key={s.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              currentSlide === index ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <img
              src={s.bgImage}
              alt={s.title}
              className="w-full h-full object-cover object-center transform scale-100 transition-transform duration-7000 ease-out"
            />
          </div>
        ))}

        {/* Dynamic Architectural Scrim Gradient - White Overlay */}
        <div
          className={`absolute inset-0 transition-opacity duration-500 pointer-events-none ${
            viewCleanImage
              ? 'bg-white/20'
              : 'bg-gradient-to-r from-white/95 via-white/85 to-white/40 sm:via-white/80 lg:to-white/25'
          }`}
        />
        {/* Subtle vertical vignette */}
        <div
          className={`absolute inset-0 transition-opacity duration-500 pointer-events-none ${
            viewCleanImage
              ? 'opacity-0'
              : 'bg-gradient-to-t from-white/90 via-transparent to-white/40'
          }`}
        />

        {/* Grid Overlay Texture */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] pointer-events-none opacity-60" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 w-full z-10">
          <div
            className={`max-w-3xl space-y-5 transition-opacity duration-300 ${
              viewCleanImage ? 'opacity-20 pointer-events-none' : 'opacity-100'
            }`}
          >
            {/* Kicker tag with Location / Spec indication */}
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50/90 backdrop-blur-md rounded-full text-[#004b97] text-xs font-bold tracking-wider uppercase border border-blue-200/80 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>{slide.kicker}</span>
            </div>

            {/* Display Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-black tracking-tight leading-[1.18] whitespace-pre-line text-balance text-slate-900 drop-shadow-xs">
              {slide.title}
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-xl font-bold text-[#004b97]">
              {slide.subtitle}
            </p>

            {/* Prose */}
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl text-balance font-medium">
              {slide.desc}
            </p>

            {/* Action Buttons */}
            <div className="pt-3 flex flex-wrap items-center gap-3">
              <button
                onClick={() => {
                  setActiveNav(slide.actionNav);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-6 py-3.5 bg-[#004b97] hover:bg-[#003d7c] text-white font-bold text-xs sm:text-sm rounded-xl shadow-lg transition-all flex items-center gap-2 cursor-pointer active:scale-98"
              >
                <span>{slide.actionText}</span>
                <ArrowRight className="w-4 h-4 text-sky-200" />
              </button>

              <button
                onClick={onOpenSurveyModal}
                className="px-6 py-3.5 bg-white hover:bg-slate-50 text-slate-800 font-bold text-xs sm:text-sm rounded-xl border border-slate-300 shadow-sm transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>무료 방문실측 예약</span>
              </button>

              <div className="flex items-center gap-2 text-xs font-medium text-slate-700 ml-1">
                <span className="px-2.5 py-1 bg-white/90 backdrop-blur-md rounded border border-slate-200 shadow-xs">
                  {slide.badge1}
                </span>
                <span className="px-2.5 py-1 bg-white/90 backdrop-blur-md rounded border border-slate-200 shadow-xs">
                  {slide.badge2}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Right Controls & Window Image Badge */}
        <div className="absolute right-4 sm:right-8 bottom-6 z-20 flex flex-wrap items-center gap-2 sm:gap-3">
          {/* Real Photo Caption Badge */}
          <div className="hidden md:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-slate-200 text-[11px] text-slate-700 shadow-md">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-semibold">{slide.imageCaption}</span>
          </div>

          {/* Toggle Full Window View Button */}
          <button
            onClick={() => setViewCleanImage(!viewCleanImage)}
            className="px-3 py-1.5 rounded-full bg-white/90 hover:bg-white text-slate-800 border border-slate-200 backdrop-blur-md transition-all text-[11px] font-medium flex items-center gap-1.5 cursor-pointer shadow-md"
            title="창호 배경 자세히 보기"
          >
            <span>{viewCleanImage ? '글씨 다시보기' : '창호 뷰 모드'}</span>
          </button>

          {/* Carousel Prev/Next Buttons */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1))}
              className="p-2 rounded-full bg-white/90 hover:bg-white text-slate-800 border border-slate-200 backdrop-blur-md transition-all cursor-pointer shadow-md"
              aria-label="이전 슬라이드"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Indicators */}
            <div className="flex items-center gap-1 px-2.5 py-1 bg-white/90 rounded-full border border-slate-200 text-xs font-mono shadow-md">
              <span className="text-[#004b97] font-bold">{currentSlide + 1}</span>
              <span className="text-slate-400">/</span>
              <span className="text-slate-400">{slides.length}</span>
            </div>

            <button
              onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
              className="p-2 rounded-full bg-white/90 hover:bg-white text-slate-800 border border-slate-200 backdrop-blur-md transition-all cursor-pointer shadow-md"
              aria-label="다음 슬라이드"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* hgwindow.co.kr Signature 4-Box Quick Navigation Strip */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 sm:-mt-12 mb-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 shadow-xl">
          {/* Box 1: 창호제작과정 */}
          <button
            onClick={() => handleQuickBox('process', 'process-window')}
            className="bg-white hover:bg-slate-50 text-slate-900 p-5 rounded-2xl border border-slate-200 text-left transition-all hover:-translate-y-1 group shadow-md cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#004b97] flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Factory className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-bold text-[#004b97] uppercase tracking-wider block mb-1">
                PROCESS 01
              </span>
              <h3 className="text-sm sm:text-base font-black tracking-tight text-slate-900">
                창호 제작과정 7단계
              </h3>
              <p className="text-[11px] text-slate-500 mt-1 line-clamp-1">
                CNC 각도절단부터 4포인트 용접까지
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-slate-700 group-hover:text-[#004b97]">
              <span>공정 자세히보기</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </button>

          {/* Box 2: 유리제작과정 */}
          <button
            onClick={() => handleQuickBox('process', 'process-glass')}
            className="bg-white hover:bg-slate-50 text-slate-900 p-5 rounded-2xl border border-slate-200 text-left transition-all hover:-translate-y-1 group shadow-md cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Layers className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-bold text-sky-700 uppercase tracking-wider block mb-1">
                PROCESS 02
              </span>
              <h3 className="text-sm sm:text-base font-black tracking-tight text-slate-900">
                복층유리 가공과정
              </h3>
              <p className="text-[11px] text-slate-500 mt-1 line-clamp-1">
                TPS 단열간봉 & 아르곤가스 90% 충진
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-slate-700 group-hover:text-sky-700">
              <span>설비 자세히보기</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </button>

          {/* Box 3: 온라인 견적문의 */}
          <button
            onClick={() => handleQuickBox('estimate', 'est-board')}
            className="bg-[#004b97] hover:bg-[#003d7c] text-white p-5 rounded-2xl border border-blue-900 text-left transition-all hover:-translate-y-1 group shadow-md cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-white/10 text-white flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <FileText className="w-5 h-5 text-sky-300" />
              </div>
              <span className="text-[11px] font-bold text-sky-300 uppercase tracking-wider block mb-1">
                ONLINE ESTIMATE
              </span>
              <h3 className="text-sm sm:text-base font-black tracking-tight text-white">
                온라인 견적문의 게시판
              </h3>
              <p className="text-[11px] text-sky-200 mt-1 line-clamp-1">
                도면/평형별 30분 내 빠른 견적 답변
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-bold text-white">
              <span>견적문의 작성하기</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform text-sky-300" />
            </div>
          </button>

          {/* Box 4: 10년 품질보증 & 인증서 */}
          <button
            onClick={() => handleQuickBox('about', 'about-cert')}
            className="bg-amber-900/90 hover:bg-amber-900 text-white p-5 rounded-2xl border border-amber-950 text-left transition-all hover:-translate-y-1 group shadow-md cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-white/10 text-amber-300 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-5 h-5 text-amber-300" />
              </div>
              <span className="text-[11px] font-bold text-amber-300 uppercase tracking-wider block mb-1">
                QUALITY ASSURANCE
              </span>
              <h3 className="text-sm sm:text-base font-black tracking-tight text-white">
                10년 품질보증 & 인증서
              </h3>
              <p className="text-[11px] text-amber-200 mt-1 line-clamp-1">
                KS 국가표준·ISO9001·직영 A/S 10년
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-bold text-white">
              <span>품질인증서 확인</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform text-amber-300" />
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};
