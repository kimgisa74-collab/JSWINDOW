import React, { useState } from 'react';
import { MainNavId, SubMenuId } from '../types';
import {
  COMPANY_INFO,
  FRAME_SPECS_LIST
} from '../data/mockData';
import {
  ArrowRight,
  Calculator,
  Factory,
  Layers,
  ShieldCheck,
  Award,
  Building2,
  FileText,
  HeadphonesIcon,
  Phone
} from 'lucide-react';
import { FactoryTourBlogSection } from './FactoryTourBlogSection';

interface AppHomeFeedProps {
  setActiveNav: (nav: MainNavId) => void;
  setActiveSubMenu: (sub: SubMenuId) => void;
  setEstimateMode: (mode: 'board' | 'calc') => void;
  onSelectQuoteWithPyeong: (pyeong: number, category: string) => void;
  onOpenSurveyModal: () => void;
}

export const AppHomeFeed: React.FC<AppHomeFeedProps> = ({
  setActiveNav,
  setActiveSubMenu,
  setEstimateMode,
  onSelectQuoteWithPyeong,
  onOpenSurveyModal
}) => {
  const [quickPyeong, setQuickPyeong] = useState<number>(32);
  const [quickScope, setQuickScope] = useState<'all' | 'external'>('all');

  const stories = [
    {
      id: 0,
      label: 'LX Z:IN 뷰프레임 2026 공식 취급 · 창호&유리공장 보유',
      title: '고품질에 가성비 끝판왕의\nJS윈도우',
      desc: 'LX Z:IN 뷰프레임 · 140S·250S 공장 직영 정찰제',
      image: '/assets/aistudio/js__________03ce6e81.png',
      ctaText: '평형별 1초 견적 보기',
      onCta: () => {
        setActiveNav('estimate');
        setEstimateMode('calc');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    {
      id: 1,
      label: '창호&유리공장 논스톱 자동화 라인',
      title: '창호&유리공장으로 논스톱 생산\n26T 복층유리 직영 가공',
      desc: '열전도 1/1000 스위글 단열간봉 · 비품 혼용 원천 차단',
      image: '/assets/kywindow/cases/case-factory.jpg',
      ctaText: '제작공정 살펴보기',
      onCta: () => {
        setActiveNav('process');
        setActiveSubMenu('process-window');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    {
      id: 2,
      label: '아침 8시 ~ 저녁 6시 원데이 시공 · 10년 보증',
      title: '살고 있는 집도 하루 만에\n외풍 · 소음 없는 기밀 시공',
      desc: '가구 · 바닥 100% 무상 보양 · 제조+시공 듀얼 책임보증',
      image: '/assets/kywindow/cases/case-apt-48p.jpg',
      ctaText: '블로그 시공사례 보기',
      href: COMPANY_INFO.blogUrl,
      onCta: () => {}
    }
  ];

  const quickPriceMap: Record<number, { min: number; max: number }> = {
    24: { min: 810, max: 1102 },
    32: { min: 1050, max: 1404 },
    38: { min: 1230, max: 1631 },
    48: { min: 1450, max: 2009 }
  };
  const baseTier = quickPriceMap[quickPyeong] ?? {
    min: Math.max(
      quickPyeong >= 40 ? 1400 : quickPyeong >= 30 ? 1000 : quickPyeong >= 20 ? 800 : 0,
      Math.round(90 + quickPyeong * 30)
    ),
    max: Math.round((180 + quickPyeong * 35) * 1.08)
  };
  const scopeMultiplier = quickScope === 'all' ? 1.0 : 0.65;
  const minEst = Math.round(baseTier.min * scopeMultiplier);
  const maxEst = Math.round(baseTier.max * scopeMultiplier);

  const quickTiles = [
    {
      label: '창호공정',
      icon: Factory,
      tint: 'bg-slate-100 text-slate-800',
      onClick: () => {
        setActiveNav('process');
        setActiveSubMenu('process-window');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    {
      label: '로이유리',
      icon: Layers,
      tint: 'bg-cyan-50 text-cyan-700',
      onClick: () => {
        setActiveNav('process');
        setActiveSubMenu('process-glass');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    {
      label: '시공사례',
      icon: ShieldCheck,
      tint: 'bg-emerald-50 text-emerald-700',
      href: COMPANY_INFO.blogUrl,
      onClick: () => {}
    },
    {
      label: '셀프견적',
      icon: Calculator,
      tint: 'bg-amber-50 text-amber-700',
      onClick: () => {
        setActiveNav('estimate');
        setEstimateMode('calc');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    {
      label: '견적문의',
      icon: FileText,
      tint: 'bg-sky-50 text-sky-700',
      onClick: () => {
        setActiveNav('estimate');
        setEstimateMode('board');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    {
      label: '품질인증',
      icon: Award,
      tint: 'bg-blue-50 text-[#004b97]',
      onClick: () => {
        setActiveNav('about');
        setActiveSubMenu('about-cert');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    {
      label: '회사소개',
      icon: Building2,
      tint: 'bg-indigo-50 text-indigo-700',
      onClick: () => {
        setActiveNav('about');
        setActiveSubMenu('about-greeting');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    {
      label: '고객지원',
      icon: HeadphonesIcon,
      tint: 'bg-blue-50 text-[#004b97]',
      onClick: () => {
        setActiveNav('cs');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  ];

  return (
    <div className="w-full px-4 py-4 space-y-5">
      {/* Row 1: Sequential Stacked Visual Story Cards + 8-Tile Quick Shortcut Grid */}
      <section className="space-y-4">
        <div className="space-y-3">
          {stories.map((story, idx) => (
            <div
              key={story.id}
              className={`relative rounded-3xl overflow-hidden bg-slate-900 flex flex-col justify-end shadow-sm ${
                idx === 0 ? 'min-h-[260px]' : 'min-h-[224px]'
              }`}
            >
              <img
                src={story.image}
                alt={story.title}
                loading={idx === 0 ? 'eager' : 'lazy'}
                referrerPolicy="no-referrer"
                className={`absolute inset-0 w-full h-full object-cover ${
                  idx === 0 ? 'brightness-[1.22] contrast-[1.04]' : 'brightness-[1.15]'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/25 to-transparent" />

              <div className="relative z-10 p-5 space-y-2">
                <div className="text-[11px] font-semibold text-sky-300 leading-snug">{story.label}</div>
                <h2 className="text-xl font-extrabold text-amber-300 drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)] tracking-tight leading-snug whitespace-pre-line text-balance">
                  {story.title}
                </h2>
                <p className="text-xs text-slate-200 leading-relaxed">
                  {story.desc}
                </p>
                <div className="pt-2 flex items-center gap-2">
                  {'href' in story && story.href ? (
                    <a
                      href={story.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 min-h-[42px] px-3 bg-[#004b97] hover:bg-[#003d7c] text-white text-xs font-bold rounded-xl transition-all active:scale-[0.98] flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap"
                    >
                      <span>{story.ctaText}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  ) : (
                    <button
                      onClick={story.onCta}
                      className="flex-1 min-h-[42px] px-3 bg-[#004b97] hover:bg-[#003d7c] text-white text-xs font-bold rounded-xl transition-all active:scale-[0.98] flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap"
                    >
                      <span>{story.ctaText}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </button>
                  )}
                  <button
                    onClick={onOpenSurveyModal}
                    className="min-h-[42px] px-3.5 bg-white/95 hover:bg-white text-slate-900 text-xs font-bold rounded-xl transition-all active:scale-[0.98] cursor-pointer whitespace-nowrap shrink-0"
                  >
                    무료 실측 예약
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* The 3대 핵심 경쟁력 - QCD Image Banner */}
        <div className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-sm p-2">
          <img
            src="/assets/aistudio/image_a44e6707.png"
            alt="The 3대 핵심 경쟁력 - QCD: 1. 화성 직영 공장 원스톱 생산, 2. 1-DAY 원데이 시공 가능, 3. 결로에 강한 단열 기술"
            className="w-full h-auto block rounded-2xl"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* App Shortcut Icon Grid */}
        <div className="bg-white rounded-3xl border border-slate-200/80 p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-slate-900">빠른 서비스</h3>
            <span className="text-[11px] text-slate-500">LX글라스 공식인증</span>
          </div>

          <div className="grid grid-cols-4 gap-1.5">
            {quickTiles.map((tile) => {
              const Icon = tile.icon;
              if ('href' in tile && tile.href) {
                return (
                  <a
                    key={tile.label}
                    href={tile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[72px] p-1.5 rounded-2xl hover:bg-slate-50 active:scale-95 transition-all flex flex-col items-center justify-center gap-1.5 cursor-pointer group"
                  >
                    <div
                      className={`w-10 h-10 rounded-2xl ${tile.tint} flex items-center justify-center transition-transform group-hover:scale-105`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-semibold text-slate-700 whitespace-nowrap">
                      {tile.label}
                    </span>
                  </a>
                );
              }
              return (
                <button
                  key={tile.label}
                  onClick={tile.onClick}
                  className="min-h-[72px] p-1.5 rounded-2xl hover:bg-slate-50 active:scale-95 transition-all flex flex-col items-center justify-center gap-1.5 cursor-pointer group"
                >
                  <div
                    className={`w-10 h-10 rounded-2xl ${tile.tint} flex items-center justify-center transition-transform group-hover:scale-105`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-semibold text-slate-700 whitespace-nowrap">
                    {tile.label}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-slate-500">상담 직통번호</span>
            <a
              href={`tel:${COMPANY_INFO.mobilePhone}`}
              className="font-bold text-[#004b97] hover:underline flex items-center gap-1 tabular-nums"
            >
              <Phone className="w-3.5 h-3.5" />
              {COMPANY_INFO.mobilePhone}
            </a>
          </div>
        </div>
      </section>

      {/* Row 2: Interactive 1-Second Quick Estimate Card + Core Basic Spec Summary */}
      <section className="space-y-4">
        <div className="bg-white rounded-3xl border border-slate-200/80 p-4 flex flex-col gap-4">
          <div className="space-y-2.5">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <h3 className="text-base font-extrabold text-slate-900">
                  우리 집 1초 평형별 투명 견적
                </h3>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  평형과 범위를 선택해 철거·시공 포함 예상가를 확인하세요
                </p>
              </div>
            </div>
            <div className="flex w-full p-1 bg-slate-100 rounded-xl">
              <button
                onClick={() => setQuickScope('all')}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                  quickScope === 'all' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'
                }`}
              >
                전체교체
              </button>
              <button
                onClick={() => setQuickScope('external')}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                  quickScope === 'external' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'
                }`}
              >
                발코니 외창
              </button>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-1.5">
            {[24, 32, 38, 48].map((p) => {
              const active = quickPyeong === p;
              return (
                <button
                  key={p}
                  onClick={() => setQuickPyeong(p)}
                  className={`min-h-[42px] rounded-xl text-xs font-bold transition-all cursor-pointer tabular-nums ${
                    active
                      ? 'bg-[#004b97] text-white shadow-xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {p}평형
                </button>
              );
            })}
          </div>

          <div className="bg-slate-50 rounded-2xl p-4 flex flex-col gap-3">
            <div>
              <div className="text-[11px] text-slate-500">
                {quickPyeong}평형 · {quickScope === 'all' ? '전체 올교체' : '발코니 외창'} · 시공·철거·마감 포함
              </div>
              <div className="text-xl font-black text-slate-900 mt-1 tabular-nums">
                {minEst.toLocaleString()}만 ~ {maxEst.toLocaleString()}만 원
              </div>
            </div>
            <button
              onClick={() => onSelectQuoteWithPyeong(quickPyeong, 'apartment')}
              className="w-full min-h-[44px] px-4 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition-all active:scale-[0.98] flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <span>상세 견적 계산</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Core Basic Spec Card */}
        <div className="bg-white rounded-3xl border border-slate-200/80 p-4 flex flex-col gap-3.5">
          <div>
            <div className="text-[11px] font-black text-[#004b97] uppercase tracking-wider">
              BASIC SPECIFICATION
            </div>
            <h3 className="text-base font-extrabold text-slate-900 mt-0.5">
              보이지 않는 기본 사양
            </h3>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="bg-slate-50 rounded-2xl p-2.5">
              <div className="text-[10px] font-bold text-slate-500">뷰프레임 바</div>
              <div className="text-sm font-black text-slate-900 mt-1 tabular-nums">
                60~250
              </div>
              <div className="text-[10px] text-slate-500">mm 정품 규격</div>
            </div>
            <div className="bg-slate-50 rounded-2xl p-2.5">
              <div className="text-[10px] font-bold text-slate-500">유리 두께</div>
              <div className="text-sm font-black text-[#004b97] mt-1 tabular-nums">
                26T
              </div>
              <div className="text-[10px] text-slate-500">26mm 로이</div>
            </div>
            <div className="bg-slate-50 rounded-2xl p-2.5">
              <div className="text-[10px] font-bold text-slate-500">마감·기밀</div>
              <div className="text-sm font-black text-emerald-700 mt-1">
                Non실리콘
              </div>
              <div className="text-[10px] text-slate-500">다중챔버 시공</div>
            </div>
          </div>

          <dl className="divide-y divide-slate-100 text-[11px]">
            {FRAME_SPECS_LIST.slice(0, 4).map((row) => (
              <div key={row.space} className="py-2 flex items-center justify-between gap-2">
                <dt className="text-slate-500 shrink-0">{row.space}</dt>
                <dd className="font-bold text-slate-900 text-right truncate">{row.spec}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Factory Tour Blog Post */}
        <FactoryTourBlogSection onOpenSurveyModal={onOpenSurveyModal} />
      </section>
    </div>
  );
};
