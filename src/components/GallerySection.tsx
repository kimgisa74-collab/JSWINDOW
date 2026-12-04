import React, { useState, useMemo } from 'react';
import { GALLERY_PROJECTS, COMPANY_INFO } from '../data/mockData';
import { GalleryProject, ActiveTab } from '../types';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import {
  Search,
  CheckCircle2,
  MapPin,
  Star,
  ArrowRight,
  X,
  PhoneCall,
  SlidersHorizontal,
  Layers,
  ExternalLink
} from 'lucide-react';

interface GallerySectionProps {
  onSelectQuoteWithPyeong?: (pyeong: number, category: string) => void;
  onOpenSurveyModal: () => void;
  setActiveTab: (tab: ActiveTab) => void;
}

export const GallerySection: React.FC<GallerySectionProps> = ({
  onSelectQuoteWithPyeong,
  onOpenSurveyModal,
  setActiveTab
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedPyeongRange, setSelectedPyeongRange] = useState<string>('all');
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [activeProjectModal, setActiveProjectModal] = useState<GalleryProject | null>(null);

  const categories = [
    { id: 'all', label: '전체보기' },
    { id: 'apartment', label: '아파트 시공' },
    { id: 'villa', label: '주택·빌라' },
    { id: 'system', label: '시스템창호' },
    { id: 'folding', label: '폴딩도어·중문' }
  ];

  const filteredProjects = useMemo(() => {
    return GALLERY_PROJECTS.filter((proj) => {
      if (selectedCategory !== 'all' && proj.category !== selectedCategory) {
        return false;
      }

      if (selectedPyeongRange === '20s' && (proj.pyeong < 20 || proj.pyeong >= 30)) return false;
      if (selectedPyeongRange === '30s' && (proj.pyeong < 30 || proj.pyeong >= 40)) return false;
      if (selectedPyeongRange === '40plus' && proj.pyeong < 40) return false;

      if (selectedBrand !== 'all' && !proj.brand.includes(selectedBrand)) return false;

      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchesTitle = proj.title.toLowerCase().includes(query);
        const matchesLoc = proj.location.toLowerCase().includes(query);
        const matchesBrand = proj.brand.toLowerCase().includes(query);
        const matchesSpec = proj.productType.toLowerCase().includes(query);
        return matchesTitle || matchesLoc || matchesBrand || matchesSpec;
      }

      return true;
    });
  }, [selectedCategory, searchQuery, selectedPyeongRange, selectedBrand]);

  const handleApplySameSpecQuote = (project: GalleryProject) => {
    if (onSelectQuoteWithPyeong) {
      onSelectQuoteWithPyeong(project.pyeong, project.category);
    } else {
      setActiveTab('quote');
    }
    setActiveProjectModal(null);
  };

  return (
    <div className="py-4 bg-transparent">
      <div className="w-full px-4 space-y-4">
        {/* Section Header */}
        <div className="text-left space-y-2.5">
          <div className="space-y-1">
            <span className="text-[11px] font-bold text-amber-200 tracking-wider uppercase block">
              JS WINDOW PORTFOLIO
            </span>
            <h2 className="text-xl font-extrabold text-white tracking-tight leading-snug">
              실제 시공 갤러리 & 고객 후기
            </h2>
            <p className="text-xs text-white/85 leading-relaxed">
              JS WINDOW 공식 네이버 블로그에서 최신 아파트·주택 시공사례와 생생한 현장 후기를 확인하실 수 있습니다.
            </p>
          </div>

          <a
            href={COMPANY_INFO.blogUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[46px] px-4 py-3 bg-[#03C75A] hover:bg-[#02b351] text-white rounded-2xl text-xs font-extrabold flex items-center justify-between shadow-xs transition-all active:scale-[0.99]"
          >
            <span className="flex items-center gap-2">
              <span className="px-1.5 py-0.5 bg-white text-[#03C75A] rounded font-black text-[10px] leading-none">
                N
              </span>
              <span>JS WINDOW 공식 블로그 시공사례 바로가기</span>
            </span>
            <ExternalLink className="w-4 h-4 shrink-0" />
          </a>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-white rounded-2xl p-3.5 shadow-xs border border-slate-200/80 space-y-2.5">
          {/* Category Segmented Buttons */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[36px] ${
                    isActive
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Search and Select dropdowns */}
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="단지명, 지역명(송파, 하남 등), 창호 검색..."
                className="w-full pl-9 pr-8 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-600 transition-all min-h-[42px]"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
                  aria-label="검색어 지우기"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2">
              <select
                value={selectedPyeongRange}
                onChange={(e) => setSelectedPyeongRange(e.target.value)}
                className="w-full py-2.5 px-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-600 transition-all cursor-pointer min-h-[42px]"
              >
                <option value="all">평형대 전체</option>
                <option value="20s">20평대 (20~29평)</option>
                <option value="30s">30평대 (30~39평)</option>
                <option value="40plus">40평대 이상</option>
              </select>

              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-full py-2.5 px-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-600 transition-all cursor-pointer min-h-[42px]"
              >
                <option value="all">뷰프레임 전체</option>
                <option value="285S">뷰프레임 285S</option>
                <option value="265S">뷰프레임 265S / 230WS</option>
                <option value="250S">뷰프레임 140S / 250S</option>
              </select>
            </div>
          </div>
        </div>

        {/* Gallery Count and Reset */}
        <div className="flex items-center justify-between text-xs text-white/85 px-0.5">
          <div className="flex items-center gap-1 tabular-nums">
            <span className="font-bold text-white">총 {filteredProjects.length}건</span>의 시공사례
          </div>
          {(selectedCategory !== 'all' || searchQuery || selectedPyeongRange !== 'all' || selectedBrand !== 'all') && (
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
                setSelectedPyeongRange('all');
                setSelectedBrand('all');
              }}
              className="text-amber-200 hover:text-white font-semibold underline underline-offset-2 cursor-pointer"
            >
              필터 초기화
            </button>
          )}
        </div>

        {/* Gallery List (Single Column Mobile Cards) */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-14 bg-white rounded-2xl border border-slate-200 p-6">
            <Layers className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <h3 className="text-sm font-bold text-slate-800">검색 조건에 맞는 시공사례가 없습니다</h3>
            <p className="text-xs text-slate-500 mt-1">다른 검색어나 필터를 선택해 보세요.</p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
                setSelectedPyeongRange('all');
                setSelectedBrand('all');
              }}
              className="mt-4 px-4 py-2.5 bg-slate-900 text-white text-xs font-semibold rounded-xl min-h-[40px]"
            >
              전체 시공사례 보기
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                onClick={() => setActiveProjectModal(project)}
                className="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs active:scale-[0.99] transition-all flex flex-col cursor-pointer"
              >
                {/* Visual Preview Container */}
                <div className="relative aspect-[16/10] bg-slate-900 overflow-hidden">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : null}

                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/35 to-transparent p-3.5 flex flex-col justify-between">
                    <div className="flex items-center justify-between text-[11px] font-semibold">
                      <span className="text-white bg-slate-900/80 backdrop-blur-md px-2 py-0.5 rounded border border-white/20 tabular-nums">
                        {project.categoryLabel} · {project.pyeong}평형
                      </span>
                      <span className="text-emerald-300 bg-slate-900/80 backdrop-blur-md px-2 py-0.5 rounded border border-emerald-400/30 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                        {project.duration}
                      </span>
                    </div>

                    {!project.image && (
                      <div className="my-auto opacity-35">
                        <svg className="w-full h-20" viewBox="0 0 200 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <rect x="10" y="5" width="180" height="70" stroke="#38bdf8" strokeWidth="2" rx="2" />
                          <line x1="100" y1="5" x2="100" y2="75" stroke="#38bdf8" strokeWidth="3" />
                        </svg>
                      </div>
                    )}

                    <div className="flex items-center justify-between text-xs text-white">
                      <span className="font-medium text-slate-200 flex items-center gap-1 drop-shadow-sm">
                        <MapPin className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                        {project.location}
                      </span>
                      <span className="text-sky-300 font-bold text-[11px] flex items-center gap-0.5 drop-shadow-sm whitespace-nowrap">
                        시공 전후비교
                        <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Content Body */}
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center flex-wrap gap-x-1.5 gap-y-0.5 text-[11px] text-slate-500 mb-1.5">
                      <span className="font-medium text-slate-700">{project.brand}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{project.completedDate} 시공</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-emerald-600 font-semibold">{project.energyRating}</span>
                    </div>

                    <h3 className="text-sm font-bold text-slate-900 leading-snug line-clamp-2">
                      {project.title}
                    </h3>

                    <p className="mt-1.5 text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {project.afterDesc}
                    </p>
                  </div>

                  {/* Customer Review Quote Snippet */}
                  <div className="mt-3 pt-3 border-t border-slate-100 flex items-center gap-2">
                    <div className="flex text-amber-500 shrink-0">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-amber-400" />
                      ))}
                    </div>
                    <p className="text-[11px] text-slate-500 italic line-clamp-1 flex-1">
                      "{project.review.comment}"
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Quick Consultation Banner */}
        <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-sky-950 rounded-2xl p-5 text-white shadow-lg space-y-4">
          <div className="space-y-1.5 text-left">
            <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider block">
              100% FACTORY-DIRECT ESTIMATION
            </span>
            <h3 className="text-lg font-bold leading-snug">
              우리 집 아파트도 하루 만에 교체할 수 있을까요?
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              전문 창호 기술자가 직접 방문하여 레이저로 정밀 실측하고 오차 없는 1:1 맞춤 견적을 무료로 드립니다.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setActiveTab('quote')}
              className="px-3 py-3 text-xs font-bold text-slate-900 bg-white hover:bg-slate-100 rounded-xl transition-colors text-center whitespace-nowrap cursor-pointer min-h-[44px]"
            >
              실시간 셀프 견적기
            </button>
            <button
              onClick={onOpenSurveyModal}
              className="px-3 py-3 text-xs font-bold text-white bg-amber-600 hover:bg-amber-500 rounded-xl transition-colors text-center shadow-sm whitespace-nowrap cursor-pointer min-h-[44px]"
            >
              무료 방문실측 신청
            </button>
          </div>
        </div>
      </div>

      {/* Detail Project Bottom Sheet Modal */}
      {activeProjectModal && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-150"
          onClick={() => setActiveProjectModal(null)}
        >
          <div
            className="bg-white rounded-t-3xl max-w-[430px] w-full max-h-[90vh] overflow-y-auto shadow-2xl border-t border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md px-4 py-3.5 border-b border-slate-200 flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center flex-wrap gap-1.5 text-[11px] text-slate-500 tabular-nums">
                  <span className="font-semibold text-amber-700">{activeProjectModal.categoryLabel}</span>
                  <span>·</span>
                  <span>{activeProjectModal.location}</span>
                  <span>·</span>
                  <span>{activeProjectModal.pyeong}평형</span>
                </div>
                <h3 className="text-base font-bold text-slate-900 mt-0.5 leading-snug">
                  {activeProjectModal.title}
                </h3>
              </div>
              <button
                onClick={() => setActiveProjectModal(null)}
                className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-colors shrink-0 min-h-[40px] min-w-[40px] flex items-center justify-center"
                aria-label="닫기"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-4 space-y-4">
              {/* Interactive Before & After Slider */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                    <SlidersHorizontal className="w-3.5 h-3.5 text-amber-600" />
                    시공 전 vs 시공 후 비교
                  </span>
                  <span className="text-[11px] text-slate-500">
                    좌우로 드래그하세요
                  </span>
                </div>
                <BeforeAfterSlider
                  beforeLabel={activeProjectModal.beforeImageTitle}
                  afterLabel={activeProjectModal.afterImageTitle}
                  beforeTitle={activeProjectModal.beforeDesc}
                  afterTitle={activeProjectModal.afterDesc}
                  aspectRatio="aspect-[16/10]"
                />
              </div>

              {/* Specification Grid (Single Column) */}
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 space-y-3">
                <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  실제 시공 적용 스펙 내역서
                </h4>
                <div className="grid grid-cols-1 gap-2.5 text-xs">
                  <div className="p-3 bg-white rounded-xl border border-slate-200/80">
                    <span className="text-[11px] text-slate-400 block mb-0.5">거실 및 외측 발코니</span>
                    <span className="font-semibold text-slate-900">{activeProjectModal.specs.livingBalcony}</span>
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-slate-200/80">
                    <span className="text-[11px] text-slate-400 block mb-0.5">침실 및 안방 내창</span>
                    <span className="font-semibold text-slate-900">{activeProjectModal.specs.bedRoom}</span>
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-slate-200/80">
                    <span className="text-[11px] text-slate-400 block mb-0.5">주방창 및 터닝도어</span>
                    <span className="font-semibold text-slate-900">{activeProjectModal.specs.kitchen}</span>
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-slate-200/80">
                    <span className="text-[11px] text-slate-400 block mb-0.5">단열 유리 사양</span>
                    <span className="font-semibold text-slate-900">{activeProjectModal.glassSpec}</span>
                  </div>
                </div>

                <div className="p-3 bg-amber-50/70 rounded-xl border border-amber-200/60 text-xs text-amber-900 leading-relaxed">
                  <span className="font-bold">현장 특이사항: </span>
                  {activeProjectModal.specs.specialFeature}
                </div>
              </div>

              {/* Customer Review Box */}
              <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-xs text-slate-900">{activeProjectModal.review.author}</span>
                    <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-semibold">
                      시공 완료 고객
                    </span>
                  </div>
                  <div className="flex text-amber-400">
                    {[...Array(activeProjectModal.review.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed italic bg-slate-50 p-3 rounded-xl border border-slate-100">
                  "{activeProjectModal.review.comment}"
                </p>
              </div>

              {/* Action Buttons (Stacked Mobile CTAs) */}
              <div className="pt-1 flex flex-col gap-2 pb-2">
                <button
                  onClick={() => {
                    setActiveProjectModal(null);
                    onOpenSurveyModal();
                  }}
                  className="w-full py-3 text-xs font-bold text-white bg-amber-600 hover:bg-amber-500 rounded-xl shadow-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer min-h-[44px]"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>무료 방문실측 예약</span>
                </button>
                <button
                  onClick={() => handleApplySameSpecQuote(activeProjectModal)}
                  className="w-full py-3 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-xl shadow-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer min-h-[44px]"
                >
                  <span>이 현장과 동일 스펙으로 견적 내기</span>
                  <ArrowRight className="w-4 h-4 text-amber-400" />
                </button>
                <button
                  onClick={() => setActiveProjectModal(null)}
                  className="w-full py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer min-h-[40px]"
                >
                  닫기
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
