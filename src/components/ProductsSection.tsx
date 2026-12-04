import React, { useState, useEffect } from 'react';
import {
  PRODUCTS_DATA,
  LX_VUEFRAME_DIMENSIONS,
  LX_VUEFRAME_HANDLES,
  LX_VUEFRAME_COLOR_SHEETS,
  LX_VUEFRAME_DETAILS,
  LX_ZIN_AWARDS,
  FRAME_SPECS_LIST
} from '../data/mockData';
import { MainNavId } from '../types';
import { GmsSpacerTechCard } from './GmsSpacerTechCard';
import {
  ShieldCheck,
  CheckCircle2,
  Wind,
  Flame,
  VolumeX,
  Droplets,
  ArrowRight,
  Award,
  Layers,
  Sparkles,
  FileDown,
  Ruler,
  Palette,
  MapPin,
  SlidersHorizontal
} from 'lucide-react';

interface ProductsSectionProps {
  initialCategory?: 'all' | 'balcony' | 'interior' | 'system' | 'door' | 'glass';
  setActiveNav: (nav: MainNavId) => void;
  onOpenSurveyModal: () => void;
}

export const ProductsSection: React.FC<ProductsSectionProps> = ({
  initialCategory = 'all',
  setActiveNav,
  onOpenSurveyModal
}) => {
  const [selectedCat, setSelectedCat] = useState<'all' | 'balcony' | 'interior' | 'system' | 'door' | 'glass'>(
    initialCategory
  );
  const [activeTechView, setActiveTechView] = useState<'multichamber' | 'bezelless' | 'emaxglass'>('multichamber');
  const [activeSpecTab, setActiveSpecTab] = useState<'space' | 'dimensions' | 'details'>('space');
  const [selectedColorCode, setSelectedColorCode] = useState<string>('WAP97');

  useEffect(() => {
    setSelectedCat(initialCategory);
  }, [initialCategory]);

  const categories = [
    { id: 'all', label: '전체 제품군' },
    { id: 'balcony', label: '발코니창 (140S·145S·250S·265S·285S)' },
    { id: 'interior', label: '일반창·분합문 (130IS~270IS·230WS)' },
    { id: 'door', label: '여닫이도어 (F-TD140S)' },
    { id: 'system', label: '여닫이창 (F-TH60S·SH60S)' },
    { id: 'glass', label: 'LX글라스 e-MAX 유리' }
  ];

  const filtered = PRODUCTS_DATA.filter((p) => {
    if (selectedCat === 'all') return true;
    return p.category === selectedCat;
  });

  const activeColor =
    LX_VUEFRAME_COLOR_SHEETS.interior.find((c) => c.code === selectedColorCode) ||
    LX_VUEFRAME_COLOR_SHEETS.interior[0];

  return (
    <div className="py-6 md:py-10 bg-transparent">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Header & Official LX Z:IN Catalog Banner */}
        <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 text-[11px] font-black text-[#004b97] tracking-[0.18em] uppercase">
                  <span>LX Z:IN WINDOW · VUE FRAME 2026</span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight text-balance">
                  LX Z:IN 창호 <span className="text-[#004b97]">뷰프레임</span><br />
                  공식 제품 카탈로그
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  슬림해진 프레임 두께만큼 더 넓어진 뷰와 다중챔버 단열, Non 실리콘 유리 마감, 베젤리스 디자인을 갖춘 2026 LX Z:IN 뷰프레임 전 제품군을 JS WINDOW 직영 공장에서 정품 제작·시공합니다.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href="/assets/aistudio/2026_________b668f7d6.pdf"
                  download="2026_LX_ZIN_뷰프레임_공식카탈로그.pdf"
                  className="min-h-[44px] px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5 transition-colors"
                >
                  <FileDown className="w-4 h-4 text-sky-400" />
                  <span>2026 뷰프레임 공식 카탈로그 PDF</span>
                </a>
                <button
                  type="button"
                  onClick={onOpenSurveyModal}
                  className="min-h-[44px] px-4 rounded-xl bg-[#004b97] hover:bg-[#003d7c] text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>무료 실측 · 모델 추천받기</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 relative min-h-[220px] sm:min-h-[280px] bg-slate-100">
              <img
                src="/assets/lx-vueframe/vue-hero.jpg"
                alt="LX Z:IN 창호 뷰프레임 거실 시공 연출"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-md rounded-2xl px-4 py-2.5 border border-slate-200/80 flex items-center justify-between gap-2 text-xs">
                <span className="font-extrabold text-slate-900">당신 삶의 품격이 되어줄 단 하나의 창호, 뷰프레임</span>
                <span className="text-[11px] font-bold text-[#004b97] shrink-0">최대 28mm 유리</span>
              </div>
            </div>
          </div>

          {/* 4 Official LX Z:IN Awards Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 border-t border-slate-200 bg-slate-50/70">
            {LX_ZIN_AWARDS.map((aw) => (
              <div key={aw.title} className="p-4 flex items-start gap-2.5">
                <Award className="w-4 h-4 text-[#004b97] shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <div className="text-[11px] font-bold text-slate-500">{aw.year} · {aw.org}</div>
                  <div className="text-xs font-extrabold text-slate-900 mt-0.5 truncate">{aw.title}</div>
                  <div className="text-[11px] font-bold text-[#004b97] mt-0.5">{aw.detail}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4 Core Performance Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-blue-50 text-[#004b97] shrink-0">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] text-slate-500 block">다중챔버 단열</span>
              <strong className="text-sm sm:text-base text-slate-900 font-bold block">최대 28mm 유리</strong>
              <p className="text-[11px] text-slate-500 mt-0.5">외부 냉기 유입 최소화</p>
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-sky-50 text-sky-700 shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] text-slate-500 block">베젤리스 디자인</span>
              <strong className="text-sm sm:text-base text-slate-900 font-bold block">285S · 270IS 적용</strong>
              <p className="text-[11px] text-slate-500 mt-0.5">벽체에 가려지는 초슬림 뷰</p>
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-700 shrink-0">
              <Droplets className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] text-slate-500 block">전 제품 기본 적용</span>
              <strong className="text-sm sm:text-base text-slate-900 font-bold block">Non 실리콘 마감</strong>
              <p className="text-[11px] text-slate-500 mt-0.5">곰팡이 줄이고 더 깨끗한 뷰</p>
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-700 shrink-0">
              <Wind className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] text-slate-500 block">부드러운 주행감</span>
              <strong className="text-sm sm:text-base text-slate-900 font-bold block">알루미늄 레일</strong>
              <p className="text-[11px] text-slate-500 mt-0.5">145S·265S·285S 적용</p>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div>
          <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((c) => {
              const active = selectedCat === c.id;
              return (
                <button
                  key={c.id}
                  onClick={() => setSelectedCat(c.id as typeof selectedCat)}
                  className={`px-4 py-2.5 text-xs font-bold rounded-xl transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#004b97] text-white shadow-sm'
                      : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {c.label}
                </button>
              );
            })}
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((prod) => (
              <article
                key={prod.id}
                className="bg-white rounded-3xl overflow-hidden border border-slate-200 hover:border-blue-300 transition-all shadow-xs flex flex-col justify-between"
              >
                <div>
                  {/* Real Official Catalog Photo */}
                  {prod.image && (
                    <div className="relative aspect-[16/9] bg-slate-100 overflow-hidden border-b border-slate-100">
                      <img
                        src={prod.image}
                        alt={prod.name}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
                        <span className="px-2.5 py-1 rounded-lg bg-slate-900/85 backdrop-blur-sm text-white text-[11px] font-bold">
                          {prod.categoryName}
                        </span>
                        {prod.bezelLess && (
                          <span className="px-2.5 py-1 rounded-lg bg-[#004b97] text-white text-[11px] font-bold">
                            베젤리스 적용 가능
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2 text-xs mb-2">
                      <span className="font-mono text-[11px] text-slate-400 truncate">
                        {prod.subName}
                      </span>
                      <span className="font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded flex items-center gap-1 shrink-0">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        {prod.insulationGrade}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">
                      {prod.name}
                    </h3>
                    <p className="text-xs sm:text-sm font-bold text-[#004b97] mt-1.5 mb-2.5">
                      {prod.tagline}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
                      {prod.description}
                    </p>

                    {/* Specs Box */}
                    <div className="grid grid-cols-2 gap-2.5 mb-5">
                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 text-xs">
                        <span className="text-slate-400 block text-[11px] mb-0.5">프레임 바 폭</span>
                        <strong className="text-slate-900 font-bold">{prod.thickness}</strong>
                      </div>
                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 text-xs">
                        <span className="text-slate-400 block text-[11px] mb-0.5">적용 유리 두께</span>
                        <strong className="text-slate-900 font-bold">
                          {prod.glassThickness || prod.airTightness}
                        </strong>
                      </div>
                    </div>

                    {/* Model Codes */}
                    {prod.models && prod.models.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5 mb-5">
                        <span className="text-[11px] font-bold text-slate-500 mr-1">구성 모델:</span>
                        {prod.models.map((m) => (
                          <span
                            key={m}
                            className="px-2 py-0.5 rounded-md bg-blue-50 text-[#004b97] text-[11px] font-bold"
                          >
                            {m}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Key Features */}
                    <div className="space-y-1.5">
                      <span className="text-xs font-bold text-slate-800 block">주요 특장점</span>
                      {prod.keyFeatures.map((feat, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-slate-600">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#004b97] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="px-6 py-4 bg-slate-50/70 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span className="text-[11px] text-slate-500 leading-snug">
                    <strong className="text-slate-700">추천 용도:</strong> {prod.recommendedFor}
                  </span>
                  <button
                    onClick={() => {
                      setActiveNav('estimate');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="px-4 py-2.5 bg-[#004b97] hover:bg-[#003d7c] text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer shrink-0"
                  >
                    <span>이 제품 견적의뢰</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Glass Product G.M.S Thermal Spacer Technical Data */}
          {(selectedCat === 'glass' || selectedCat === 'all') && (
            <div className="mt-8">
              <GmsSpacerTechCard />
            </div>
          )}
        </div>

        {/* Interactive Official Reference: Space Guide / Dimensions / Details */}
        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-[11px] font-black text-[#004b97] uppercase tracking-[0.18em] block mb-1">
                OFFICIAL SPECIFICATION GUIDE
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900">
                공간별 적용 제품 · 세부 치수 · 디테일 옵션
              </h3>
            </div>

            <div className="inline-flex p-1 bg-slate-100 rounded-xl self-start">
              <button
                type="button"
                onClick={() => setActiveSpecTab('space')}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5 ${
                  activeSpecTab === 'space' ? 'bg-white text-[#004b97] shadow-xs' : 'text-slate-600'
                }`}
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>공간별 적용</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveSpecTab('dimensions')}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5 ${
                  activeSpecTab === 'dimensions' ? 'bg-white text-[#004b97] shadow-xs' : 'text-slate-600'
                }`}
              >
                <Ruler className="w-3.5 h-3.5" />
                <span>세부 치수표 (13종)</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveSpecTab('details')}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5 ${
                  activeSpecTab === 'details' ? 'bg-white text-[#004b97] shadow-xs' : 'text-slate-600'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>디테일 옵션</span>
              </button>
            </div>
          </div>

          {activeSpecTab === 'space' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 bg-slate-50 rounded-2xl border border-slate-200 p-3 flex items-center justify-center">
                <img
                  src="/assets/lx-vueframe/vue-space-map.jpg"
                  alt="LX Z:IN 뷰프레임 공간별 적용 가능 제품 안내도"
                  loading="lazy"
                  className="w-full h-auto rounded-xl object-contain"
                />
              </div>
              <div className="lg:col-span-5 space-y-3">
                <h4 className="text-sm font-extrabold text-slate-900">
                  우리 집 공간별 뷰프레임 표준 적용 매칭
                </h4>
                <dl className="divide-y divide-slate-100 border border-slate-200 rounded-2xl overflow-hidden text-xs">
                  {FRAME_SPECS_LIST.map((row) => (
                    <div key={row.space} className="p-3 bg-white flex items-center justify-between gap-3">
                      <dt className="font-bold text-slate-600 shrink-0">{row.space}</dt>
                      <dd className="font-extrabold text-slate-900 text-right">{row.spec}</dd>
                    </div>
                  ))}
                </dl>
                <p className="text-[11px] text-slate-500">
                  ※ 확장 여부와 현장 개구부 구조에 따라 무료 방문실측 시 최적의 뷰프레임 모델을 1:1 매칭해 드립니다.
                </p>
              </div>
            </div>
          )}

          {activeSpecTab === 'dimensions' && (
            <div className="overflow-x-auto border border-slate-200 rounded-2xl">
              <table className="w-full text-left text-xs border-collapse min-w-[680px]">
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th className="py-3 px-3.5 font-bold">모델명</th>
                    <th className="py-3 px-3 font-bold">구분</th>
                    <th className="py-3 px-3 font-bold">BF 폭</th>
                    <th className="py-3 px-3 font-bold">BF 높이</th>
                    <th className="py-3 px-3 font-bold">SF 폭</th>
                    <th className="py-3 px-3 font-bold">SF 높이</th>
                    <th className="py-3 px-3 font-bold">입면 높이</th>
                    <th className="py-3 px-3 font-bold">유리 두께</th>
                    <th className="py-3 px-3 font-bold">비고</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {LX_VUEFRAME_DIMENSIONS.map((row) => (
                    <tr key={row.model} className="hover:bg-slate-50/80">
                      <td className="py-2.5 px-3.5 font-black text-[#004b97] whitespace-nowrap">{row.model}</td>
                      <td className="py-2.5 px-3 font-semibold text-slate-800 whitespace-nowrap">{row.category}</td>
                      <td className="py-2.5 px-3 tabular-nums text-slate-700">{row.bfWidth}</td>
                      <td className="py-2.5 px-3 tabular-nums text-slate-700">{row.bfHeight}</td>
                      <td className="py-2.5 px-3 tabular-nums text-slate-700">{row.sfWidth}</td>
                      <td className="py-2.5 px-3 tabular-nums text-slate-700">{row.sfHeight}</td>
                      <td className="py-2.5 px-3 tabular-nums font-bold text-slate-900">{row.elevation}</td>
                      <td className="py-2.5 px-3 tabular-nums text-slate-700">{row.glass}</td>
                      <td className="py-2.5 px-3 text-slate-600">{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeSpecTab === 'details' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {LX_VUEFRAME_DETAILS.map((d) => (
                <div key={d.title} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-sm font-extrabold text-slate-900">{d.title}</h4>
                    <span className="text-[11px] font-bold text-[#004b97] shrink-0">{d.badge}</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{d.desc}</p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Antibacterial Handles & 12 Color Sheets + Exterior ASA */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Handles */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-6 flex flex-col justify-between gap-5">
            <div>
              <span className="text-[11px] font-black text-[#004b97] uppercase tracking-wider block mb-1">
                ANTIBACTERIAL HANDLE (ISO 22196:2011)
              </span>
              <h3 className="text-lg font-black text-slate-900">
                항균 성능 핸들 3대 라인
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                광촉매 항균 코팅이 적용된 LX Z:IN 정품 핸들 · 광폭단창 양방향 핸들 선택 가능
              </p>
            </div>

            <div className="space-y-3">
              {LX_VUEFRAME_HANDLES.map((h) => (
                <div key={h.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <strong className="text-sm font-extrabold text-slate-900">{h.name}</strong>
                    <span className="text-[11px] font-bold text-[#004b97]">{h.badge}</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{h.desc}</p>
                  <div className="text-[11px] text-slate-500 pt-1">
                    구성: {h.types.join(' · ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Color Sheets */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 flex flex-col justify-between gap-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[11px] font-black text-[#004b97] uppercase tracking-wider block mb-1">
                  COLOR SHEET &amp; EXTERIOR ASA
                </span>
                <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                  <Palette className="w-5 h-5 text-[#004b97]" />
                  <span>내부 컬러 시트 12종 &amp; 외부 ASA 컬러</span>
                </h3>
              </div>
              <div className="text-right shrink-0">
                <div className="text-xs font-extrabold text-slate-900">{activeColor.name}</div>
                <div className="text-[11px] font-mono text-slate-500">{activeColor.code}</div>
              </div>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
              {LX_VUEFRAME_COLOR_SHEETS.interior.map((sheet) => {
                const isSelected = selectedColorCode === sheet.code;
                return (
                  <button
                    key={sheet.code}
                    type="button"
                    onClick={() => setSelectedColorCode(sheet.code)}
                    className={`p-2.5 rounded-2xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#004b97] bg-blue-50/40 ring-1 ring-[#004b97]/30'
                        : 'border-slate-200 bg-slate-50/50 hover:border-slate-300'
                    }`}
                  >
                    <div
                      className="w-full h-9 rounded-xl border border-slate-300/60 mb-2 shadow-inner"
                      style={{ backgroundColor: sheet.hex }}
                    />
                    <div className="text-xs font-bold text-slate-900 truncate">{sheet.name}</div>
                    <div className="text-[10px] font-mono text-slate-500">{sheet.code}</div>
                  </button>
                );
              })}
            </div>

            <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {LX_VUEFRAME_COLOR_SHEETS.exterior.map((ext) => (
                <div key={ext.code} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-xl border border-slate-300 shrink-0"
                    style={{ backgroundColor: ext.hex }}
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold text-slate-900">
                      외부 {ext.name} <span className="text-[10px] font-mono text-slate-500">{ext.code}</span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">{ext.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Technical Structure Deep Dive */}
        <div className="bg-[#0b1e36] text-white rounded-3xl p-6 sm:p-10 shadow-xl border border-blue-900/60">
          <div className="max-w-2xl mb-6">
            <span className="text-xs font-bold text-sky-400 uppercase tracking-wider block mb-1">
              VUE FRAME ENGINEERING EXCELLENCE
            </span>
            <h3 className="text-2xl sm:text-3xl font-black tracking-tight">
              LX Z:IN 뷰프레임 &amp; LX글라스 3대 핵심 기술 구조
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-2">
              다중챔버 단열 프로파일, 베젤리스 &amp; Non 실리콘 마감, 직영 가공 24~28mm 더블로이 복층유리의 시너지로 사계절 쾌적한 공간을 완성합니다.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            <button
              onClick={() => setActiveTechView('multichamber')}
              className={`px-4 py-2 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                activeTechView === 'multichamber'
                  ? 'bg-[#004b97] text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              01. 뷰프레임 다중챔버 단열 구조
            </button>
            <button
              onClick={() => setActiveTechView('bezelless')}
              className={`px-4 py-2 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                activeTechView === 'bezelless'
                  ? 'bg-[#004b97] text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              02. 베젤리스 · 알루미늄 레일 · Non 실리콘
            </button>
            <button
              onClick={() => setActiveTechView('emaxglass')}
              className={`px-4 py-2 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                activeTechView === 'emaxglass'
                  ? 'bg-[#004b97] text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              03. 최대 28mm LX글라스 e-MAX · G.M.S 단열간봉
            </button>
          </div>

          {activeTechView === 'multichamber' && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-slate-900/60 p-6 rounded-2xl border border-slate-800">
              <div className="md:col-span-5 bg-white rounded-xl p-3 flex items-center justify-center border border-slate-700 overflow-hidden">
                <img
                  src="/assets/lx-vueframe/vue-multichamber.jpg"
                  alt="LX Z:IN 뷰프레임 265S 다중챔버구조 단면도"
                  loading="lazy"
                  className="w-full h-auto object-contain rounded-lg"
                />
              </div>
              <div className="md:col-span-7 space-y-4">
                <h4 className="text-xl font-bold text-sky-400">
                  창짝·창틀 내부 다중챔버(Multi-Chamber) 단열 구조
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  뷰프레임 창짝과 창틀 내부에 여러 겹의 독립된 공간(다중챔버)이 공기층을 형성하여 외부의 찬 냉기 유입과 열 손실을 최소화합니다. 정품 아연도금 보강재가 중심부를 견고하게 지지하여 고층 아파트의 강한 풍압에도 흔들림이 없습니다.
                </p>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 bg-slate-900 rounded-lg border border-slate-800">
                    <span className="text-slate-400 block mb-0.5">적용 모델</span>
                    <span className="font-semibold text-white">F-140S/250S · F-145S/265S/285S</span>
                  </div>
                  <div className="p-3 bg-slate-900 rounded-lg border border-slate-800">
                    <span className="text-slate-400 block mb-0.5">최대 유리 두께</span>
                    <span className="font-semibold text-white">24 · 26 · 28mm 고단열 복층</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTechView === 'bezelless' && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-slate-900/60 p-6 rounded-2xl border border-slate-800">
              <div className="md:col-span-5 rounded-xl overflow-hidden border border-slate-700">
                <img
                  src="/assets/lx-vueframe/vue-145s-265s-285s.jpg"
                  alt="LX Z:IN 뷰프레임 베젤리스 디자인 적용 거실"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="md:col-span-7 space-y-4">
                <h4 className="text-xl font-bold text-sky-400">
                  베젤리스 디자인 &amp; Non 실리콘 유리 마감
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  뷰프레임 285S(발코니창)와 270IS(일반창)는 창틀 프레임이 벽체에 가려지는 베젤리스(12mm) 디자인을 적용해 압도적인 개방감을 선사합니다. 또한 전 제품에 Non 실리콘 유리 마감을 기본 적용해 실리콘 변색·곰팡이 걱정 없이 미니멀한 시야를 유지합니다.
                </p>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 bg-slate-900 rounded-lg border border-slate-800">
                    <span className="text-slate-400 block mb-0.5">전면 레일 (145S/265S/285S)</span>
                    <span className="font-semibold text-white">부드러운 알루미늄 레일</span>
                  </div>
                  <div className="p-3 bg-slate-900 rounded-lg border border-slate-800">
                    <span className="text-slate-400 block mb-0.5">유리 마감</span>
                    <span className="font-semibold text-white">Non 실리콘 전 모델 적용</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTechView === 'emaxglass' && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-slate-900/60 p-6 rounded-2xl border border-slate-800">
              <div className="md:col-span-5 aspect-square max-h-[260px] bg-white rounded-xl p-4 flex items-center justify-center border border-slate-700 overflow-hidden mx-auto w-full">
                <img
                  src="/assets/kywindow/assets/spec/double-loe.jpg"
                  alt="더블로이 유리 구조도"
                  loading="lazy"
                  className="max-w-full max-h-full object-contain"
                />
              </div>
              <div className="md:col-span-7 space-y-4">
                <h4 className="text-xl font-bold text-sky-400">
                  24~28mm LX글라스 e-MAX 더블로이 &amp; G.M.S 일체형 단열간봉
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  JS WINDOW 화성 직영 유리공장에서 뷰프레임 최대 28mm 규격에 맞춰 직접 가공한 LX글라스 e-MAX Club 더블로이 유리를 적용합니다. 간봉·부틸·흡습제를 하나로 결합한 6중 복합 구조의 G.M.S 일체형 단열간봉(90° 일체 절곡)과 아르곤 가스 90% 이상 충진으로 결로와 냉난방비 손실을 획기적으로 낮춥니다.
                </p>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 bg-slate-900 rounded-lg border border-slate-800">
                    <span className="text-slate-400 block mb-0.5">단열 성능</span>
                    <span className="font-semibold text-white">열관류율 0.78 W/m²K (1등급)</span>
                  </div>
                  <div className="p-3 bg-slate-900 rounded-lg border border-slate-800">
                    <span className="text-slate-400 block mb-0.5">적용 단열간봉</span>
                    <span className="font-semibold text-white">G.M.S 6중 일체형 · TPS 단열간봉</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
