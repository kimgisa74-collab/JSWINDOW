import React from 'react';
import {
  KY_INCLUDED_BENEFITS,
  KY_GLASS_COMPARISON,
  COMPANY_INFO
} from '../data/mockData';
import {
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Layers,
  Wrench,
  Award,
  Zap,
  HelpCircle
} from 'lucide-react';
import { MainNavId } from '../types';

interface KyWindowShowcaseProps {
  onOpenSurveyModal: () => void;
  setActiveNav: (nav: MainNavId) => void;
}

export const KyWindowShowcase: React.FC<KyWindowShowcaseProps> = ({
  onOpenSurveyModal,
  setActiveNav
}) => {
  return (
    <div className="py-16 md:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Section 1: All-Inclusive 5 Benefits from kywindow1.com */}
        <div>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#004b97] tracking-wider uppercase mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#004b97]" />
              TRANSPARENT ALL-INCLUSIVE SERVICE
              <span className="w-1.5 h-1.5 rounded-full bg-[#004b97]" />
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight text-balance">
              추가금 없는 투명 정찰제 · 기본 포함 4대 서비스
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-slate-600 text-balance">
              시공비, 사다리차 양중, 방충망, 노후 폐자재 철거 수거까지 모두 기본 견적에 투명하게 포함되어 있습니다.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {KY_INCLUDED_BENEFITS.map((ben) => (
              <div
                key={ben.id}
                className="bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 hover:border-[#004b97] transition-all hover:shadow-md flex flex-col group"
              >
                <div className="aspect-[16/10] bg-slate-900 relative overflow-hidden">
                  <img
                    src={ben.image}
                    alt={ben.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-2 left-2 bg-[#004b97] text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-sm">
                    {ben.badge}
                  </span>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#004b97] transition-colors mb-1">
                      {ben.title}
                    </h3>
                    <p className="text-[11px] text-slate-600 leading-relaxed">
                      {ben.desc}
                    </p>
                  </div>
                  <div className="mt-3 pt-2 border-t border-slate-200/80 flex items-center gap-1 text-[10px] text-emerald-700 font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>추가 비용 0원 보장</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 2: Real Glass Architecture Comparison (single vs double low-e) */}
        <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-slate-800 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-bold text-sky-400 tracking-wider uppercase block">
                HIGH-PERFORMANCE LOW-E COATING
              </span>
              <h3 className="text-2xl sm:text-3xl font-black tracking-tight leading-snug">
                일반 로이유리와<br />
                <span className="text-sky-300">JS WINDOW 더블로이</span>의 차이
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                일반 로이유리는 은(Ag)막이 1겹으로 실내 온기만을 반사하지만, JS WINDOW가 적용하는 LX글라스 공식인증 더블로이는 은 코팅이 2겹으로 처리되어 <strong>여름철 외부 태양열을 차단하고 겨울철 실내 온기를 완벽하게 보존</strong>합니다.
              </p>

              <div className="space-y-2.5 pt-2 text-xs">
                <div className="flex items-center gap-2 text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>여름철 실내 냉방 부하 35% 감소</span>
                </div>
                <div className="flex items-center gap-2 text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>겨울철 실내 난방열 유출 45% 차단</span>
                </div>
                <div className="flex items-center gap-2 text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>TPS 단열간봉과 결합하여 결로 99% 억제</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => {
                    setActiveNav('products');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-5 py-2.5 bg-[#004b97] hover:bg-[#003d7c] text-white text-xs font-bold rounded-xl transition-all inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>고성능 로이유리 스펙 자세히보기</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Visual Glass Comparison Columns */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Single Low-E */}
              <div className="bg-slate-800/80 rounded-2xl p-5 border border-slate-700 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs mb-3">
                    <span className="font-bold text-slate-300">일반 로이유리</span>
                    <span className="bg-slate-700 text-slate-300 text-[10px] px-2 py-0.5 rounded font-bold">
                      {KY_GLASS_COMPARISON.singleLoe.badge}
                    </span>
                  </div>
                  <div className="aspect-[4/3] bg-white rounded-xl overflow-hidden mb-3 p-2 flex items-center justify-center">
                    <img
                      src={KY_GLASS_COMPARISON.singleLoe.image}
                      alt={KY_GLASS_COMPARISON.singleLoe.title}
                      loading="lazy"
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {KY_GLASS_COMPARISON.singleLoe.desc}
                  </p>
                </div>
                <span className="text-[11px] text-slate-400 mt-3 pt-2 border-t border-slate-700/80 block">
                  실내 난방 온기 반사 기본 성능
                </span>
              </div>

              {/* Double Low-E */}
              <div className="bg-gradient-to-b from-blue-950/80 to-slate-800 rounded-2xl p-5 border-2 border-sky-400 shadow-lg flex flex-col justify-between relative overflow-hidden">
                <span className="absolute top-2 right-2 bg-sky-500 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded">
                  추천 사양
                </span>
                <div>
                  <div className="flex items-center justify-between text-xs mb-3">
                    <span className="font-bold text-sky-300">JS WINDOW 더블로이</span>
                  </div>
                  <div className="aspect-[4/3] bg-white rounded-xl overflow-hidden mb-3 p-2 flex items-center justify-center">
                    <img
                      src={KY_GLASS_COMPARISON.doubleLoe.image}
                      alt={KY_GLASS_COMPARISON.doubleLoe.title}
                      loading="lazy"
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <p className="text-xs text-sky-100 leading-relaxed font-medium">
                    {KY_GLASS_COMPARISON.doubleLoe.desc}
                  </p>
                </div>
                <span className="text-[11px] text-sky-300 font-bold mt-3 pt-2 border-t border-sky-500/30 block">
                  에너지 1등급 · 태양열 차단 + 온기 보존
                </span>
              </div>
            </div>
          </div>
        </div>


        {/* Section 4: Real Construction Photos Showcase */}
        <div className="bg-slate-50 rounded-3xl p-6 sm:p-10 border border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <span className="text-xs font-bold text-[#004b97] tracking-wider uppercase block mb-1">
                ACTUAL CONSTRUCTION ON-SITE
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                실제 창호 시공 & 직영 공장 가공 현장 사진
              </h3>
              <p className="text-xs text-slate-600 mt-1">
                숙련된 본사 정규직 시공팀이 직접 완성한 현장의 실제 모습입니다.
              </p>
            </div>
            <button
              onClick={() => {
                setActiveNav('portfolio');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-xs font-bold text-[#004b97] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>시공사례 갤러리 전체보기</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-2xl overflow-hidden bg-slate-900 border border-slate-200 shadow-xs group">
              <div className="aspect-[4/3] overflow-hidden relative">
                <img
                  src="/assets/kywindow/cases/case-apt-48p.jpg"
                  alt="48평 아파트 샷시 전체교체"
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute bottom-2 left-2 bg-black/70 text-white text-[10px] px-2 py-0.5 rounded">
                  구로 삼천리 48평 완공
                </span>
              </div>
              <div className="p-3 bg-white text-xs">
                <strong className="text-slate-900 block truncate">아파트 발코니 이중창 당일 완공</strong>
                <span className="text-slate-500 text-[11px]">LX 1등급 고기밀 이중창</span>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden bg-slate-900 border border-slate-200 shadow-xs group">
              <div className="aspect-[4/3] overflow-hidden relative">
                <img
                  src="/assets/kywindow/cases/case-factory.jpg"
                  alt="창호 직영 공장 제작"
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute bottom-2 left-2 bg-black/70 text-white text-[10px] px-2 py-0.5 rounded">
                  직영 가공공장 직송
                </span>
              </div>
              <div className="p-3 bg-white text-xs">
                <strong className="text-slate-900 block truncate">1,500평 자동화 라인 제작</strong>
                <span className="text-slate-500 text-[11px]">CNC 정밀 절단 및 4포인트 용접</span>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden bg-slate-900 border border-slate-200 shadow-xs group">
              <div className="aspect-[4/3] overflow-hidden relative">
                <img
                  src="/assets/kywindow/cases/case-foam-insul.jpg"
                  alt="초밀도 우레탄폼 단열 시공"
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute bottom-2 left-2 bg-black/70 text-white text-[10px] px-2 py-0.5 rounded">
                  초밀도 단열폼 충진
                </span>
              </div>
              <div className="p-3 bg-white text-xs">
                <strong className="text-slate-900 block truncate">외풍 제로 단열 폼 정밀 충진</strong>
                <span className="text-slate-500 text-[11px]">빈틈없는 4방향 기밀 시공</span>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden bg-slate-900 border border-slate-200 shadow-xs group">
              <div className="aspect-[4/3] overflow-hidden relative">
                <img
                  src="/assets/kywindow/cases/case-kcc-install.jpg"
                  alt="LX 창호 교체 완료"
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute bottom-2 left-2 bg-black/70 text-white text-[10px] px-2 py-0.5 rounded">
                  LX 정품 시공 완료
                </span>
              </div>
              <div className="p-3 bg-white text-xs">
                <strong className="text-slate-900 block truncate">화이트 뷰프레임 와이드 조망</strong>
                <span className="text-slate-500 text-[11px]">오토락 자동잠금 핸들 장착</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
