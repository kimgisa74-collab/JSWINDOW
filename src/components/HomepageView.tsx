import React, { useState } from 'react';
import {
  COMPANY_INFO,
  KY_INCLUDED_BENEFITS,
  KY_GLASS_COMPARISON,
  TRANSPARENT_PRICE_PLANS,
  FRAME_SPECS_LIST,
  CUSTOMER_REVIEWS,
  WARRANTY_POLICY,
  QUALITY_CERTIFICATES,
  FAQS_DATA,
  PRODUCTS_DATA,
  LX_VUEFRAME_HANDLES,
  LX_VUEFRAME_COLOR_SHEETS,
  LX_ZIN_AWARDS
} from '../data/mockData';
import {
  Phone,
  ArrowRight,
  Check,
  CheckCircle2,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Smartphone,
  Globe,
  X,
  Send,
  Star,
  MapPin,
  Award,
  Clock,
  Factory,
  Handshake,
  Share2,
  MessageCircle,
  CalendarCheck,
  PlayCircle,
  FileDown,
  Palette,
  Lock,
  Search,
  ClipboardList
} from 'lucide-react';
import { createConsultation } from '../services/consultationApi';
import { GmsSpacerTechCard } from './GmsSpacerTechCard';
import { NotificationDeliverySummary } from '../types';
import { NotificationDispatchCard } from './NotificationDispatchCard';

interface HomepageViewProps {
  onSwitchToApp: (targetScreen?: 'home' | 'products' | 'process' | 'portfolio' | 'estimate' | 'about' | 'cs') => void;
  onOpenSurveyModal: (initialNotes?: string) => void;
  onOpenConsultCenter: (tab: 'admin' | 'customer', receiptCode?: string) => void;
}

export const HomepageView: React.FC<HomepageViewProps> = ({
  onSwitchToApp,
  onOpenSurveyModal,
  onOpenConsultCenter
}) => {
  const [priceScope, setPriceScope] = useState<'all' | 'external'>('all');
  const [quickTier, setQuickTier] = useState<'20s' | '30s' | '40s'>('30s');
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [warrantyDialogOpen, setWarrantyDialogOpen] = useState(false);
  const [privacyDialogOpen, setPrivacyDialogOpen] = useState(false);
  const [zoomCertImg, setZoomCertImg] = useState<{ src: string; title: string } | null>(null);
  const [copiedToast, setCopiedToast] = useState(false);
  const [kakaoNotice, setKakaoNotice] = useState(false);

  // Embedded Consultation Form
  const [custName, setCustName] = useState('');
  const [custPhone, setCustPhone] = useState('');
  const [custType, setCustType] = useState('아파트');
  const [custRegion, setCustRegion] = useState('');
  const [custSize, setCustSize] = useState('32평');
  const [custMessage, setCustMessage] = useState('');
  const [privacyAgree, setPrivacyAgree] = useState(true);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [issuedReceiptCode, setIssuedReceiptCode] = useState('');
  const [issuedNotification, setIssuedNotification] = useState<NotificationDeliverySummary | null>(null);

  const handleShareLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedToast(true);
      setTimeout(() => setCopiedToast(false), 2400);
    } catch {
      setCopiedToast(true);
      setTimeout(() => setCopiedToast(false), 2400);
    }
  };

  const handleKakaoLink = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY_INFO.mobilePhone);
    } catch {
      // Clipboard may be restricted in some browsers; kakaotalk:// href still triggers
    }
    setKakaoNotice(true);
    setTimeout(() => setKakaoNotice(false), 6000);
  };

  const handlePartnerConsult = () => {
    setCustType('상가·사무실');
    setCustMessage(
      `[B2R 인테리어·시공 파트너십 / 도매 단가 문의]\n• 공장 직거래 도매 단가표 및 LX 정품 창호·복층유리 납기 상담 요청드립니다.`
    );
    setFormSubmitted(false);
    scrollToSection('consult');
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handlePlanSelect = (pyeong: number, range: string) => {
    setCustSize(`${pyeong}평`);
    setCustMessage(
      `[평형별 투명 견적 문의]\n• 희망 평형: ${pyeong}평형 아파트 (${priceScope === 'all' ? '전체 올교체' : '발코니 외창'})\n• 안내 예상 범위: ${range}원\n• 무료 레이저 방문실측 일정 안내 부탁드립니다.`
    );
    setFormSubmitted(false);
    scrollToSection('consult');
  };

  const handleConsultSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!custName.trim() || !custPhone.trim() || !privacyAgree) return;
    setFormError('');
    setFormSubmitting(true);
    try {
      const created = await createConsultation({
        name: custName.trim(),
        phone: custPhone.trim(),
        buildingType: custType,
        region: custRegion.trim() || '수도권/미기재',
        pyeong: custSize.trim() || '미기재',
        scope: priceScope === 'all' ? '세대 전체 올교체' : '발코니 외창 교체',
        message: custMessage.trim(),
        source: '홈페이지 상담',
      });
      setIssuedReceiptCode(created.receiptCode);
      setIssuedNotification(created.notification ?? null);
      setFormSubmitted(true);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : '상담 신청 접수 중 오류가 발생했습니다.');
    } finally {
      setFormSubmitting(false);
    }
  };

  const visibleReviews = showAllReviews ? CUSTOMER_REVIEWS : CUSTOMER_REVIEWS.slice(0, 3);

  const processSteps = [
    { step: '01', title: '상담 · 3초 간편견적', desc: '전화·온라인·평형별 3초 견적으로 1차 정찰 예상 금액 안내' },
    { step: '02', title: '무료 레이저 실측', desc: '본사 수석 팀장 직접 방문, 수평·수직 정밀 측정 및 최종 견적 확정' },
    { step: '03', title: '화성 직영공장 제작', desc: 'LX 정품 프로파일 CNC 4축 가공 및 TPS 아르곤 복층유리 직생산' },
    { step: '04', title: '100% 가구·바닥 보양', desc: '살고 있는 집도 안심할 수 있도록 전 구역 철저한 보양 후 기존 창 철거' },
    { step: '05', title: '원데이 기밀 책임시공', desc: '본사 정규직 시공팀의 수평 안착·우레탄 충진·실리콘 코킹 마감' },
    { step: '06', title: '최종 검수 · 10년 보증', desc: '고객 합동 개폐·기밀 점검, 클린 청소 후 10년 품질보증서 발급' }
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-blue-100 selection:text-[#004b97]">
      {/* Sticky Minimal Header (36window.com single-row structure + Web/App Mode Switcher) */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2.5 text-left cursor-pointer shrink-0"
          >
            <img
              src="/assets/aistudio/JS_________1m_5a308899.png"
              alt="JS WINDOW"
              className="h-10 w-10 rounded-lg object-contain"
              referrerPolicy="no-referrer"
            />
            <div className="hidden sm:block">
              <div className="text-base font-black tracking-tight text-slate-900 leading-none">
                JS WINDOW
              </div>
              <div className="text-[10px] font-bold text-[#004b97] tracking-tight mt-0.5">
                LX글라스 공식 인증 대리점
              </div>
            </div>
          </button>

          {/* Center Anchor Navigation (Desktop) */}
          <nav className="hidden lg:flex items-center gap-5 text-sm font-bold text-slate-600">
            <button onClick={() => scrollToSection('benefit')} className="hover:text-[#004b97] transition-colors cursor-pointer">
              회사소개
            </button>
            <button onClick={() => scrollToSection('price')} className="hover:text-[#004b97] transition-colors cursor-pointer">
              가격
            </button>
            <button onClick={() => scrollToSection('products')} className="hover:text-[#004b97] transition-colors cursor-pointer text-[#004b97]">
              제품
            </button>
            <button onClick={() => scrollToSection('spec')} className="hover:text-[#004b97] transition-colors cursor-pointer">
              기본사양
            </button>
            <button onClick={() => scrollToSection('process')} className="hover:text-[#004b97] transition-colors cursor-pointer">
              시공
            </button>
            <button onClick={() => scrollToSection('reviews')} className="hover:text-[#004b97] transition-colors cursor-pointer">
              고객후기
            </button>
            <button onClick={() => onOpenConsultCenter('customer')} className="hover:text-[#004b97] transition-colors cursor-pointer flex items-center gap-1">
              <ClipboardList className="w-3.5 h-3.5 text-[#004b97]" />
              <span>상담조회</span>
            </button>
          </nav>

          {/* Right: Admin Console + Direct Phone CTA */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">

            <button
              type="button"
              onClick={() => onOpenConsultCenter('admin')}
              className="inline-flex items-center gap-1.5 h-10 px-3 bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 rounded-xl transition-colors text-xs font-bold cursor-pointer whitespace-nowrap"
              title="상담신청 관리자 화면 열기"
            >
              <Lock className="w-3.5 h-3.5 text-[#004b97]" />
              <span>관리자</span>
            </button>

            <a
              href={`tel:${COMPANY_INFO.mobilePhone}`}
              className="hidden md:inline-flex items-center gap-2 h-10 px-4 bg-[#004b97] hover:bg-[#003d7c] text-white rounded-xl transition-colors text-xs font-bold whitespace-nowrap tabular-nums"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>무료상담: {COMPANY_INFO.mobilePhone}</span>
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* 1. HERO SECTION (Crisp White Editorial Canvas + Architectural Visual Stage) */}
        <section className="bg-white border-b border-slate-200/80 pt-10 pb-12 sm:pt-14 sm:pb-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Editorial Copy */}
              <div className="lg:col-span-6 space-y-5">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-bold text-slate-600">
                  <span className="text-[#004b97] flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" /> 창호&유리공장 동시 보유
                  </span>
                  <span aria-hidden="true" className="text-slate-300">·</span>
                  <span className="flex items-center gap-1">
                    <Check className="w-3.5 h-3.5 text-[#004b97]" /> LX글라스 · LX Z:IN 정품
                  </span>
                  <span aria-hidden="true" className="text-slate-300">·</span>
                  <span className="flex items-center gap-1">
                    <Check className="w-3.5 h-3.5 text-[#004b97]" /> 추가금 0원 정찰제
                  </span>
                  <span aria-hidden="true" className="text-slate-300">·</span>
                  <span className="flex items-center gap-1">
                    <Check className="w-3.5 h-3.5 text-[#004b97]" /> 아침 8시~저녁 6시 원데이
                  </span>
                </div>

                <div className="text-[11px] font-black tracking-[0.2em] text-[#004b97] uppercase">
                  JS WINDOW · 창호&amp;유리 추가마진 &quot;0&quot; 직영 시스템
                </div>

                <h1 className="text-3xl sm:text-4xl xl:text-[2.75rem] font-black text-slate-900 tracking-tight leading-[1.2] text-balance">
                  고품질에 가성비 끝판왕의<br />
                  <span className="text-[#004b97]">JS윈도우</span>
                </h1>

                <p className="text-lg sm:text-xl font-extrabold text-slate-800 tracking-tight leading-snug">
                  추가금 없는 100% 정찰제<br />
                  창호·유리 공장 직영 시공
                </p>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                  중첩된 다단계 유통 마진을 걷어내고, <strong className="text-slate-900">창호&amp;유리공장 동시 보유 논스톱 생산</strong>으로 단납기와 압도적 원가 경쟁력을 실현합니다.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => scrollToSection('price')}
                    className="min-h-[48px] px-6 bg-[#004b97] hover:bg-[#003d7c] text-white text-sm font-extrabold rounded-2xl shadow-sm transition-all active:scale-[0.98] cursor-pointer flex items-center gap-2"
                  >
                    <span>평형별 3초 간편견적 확인</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenSurveyModal()}
                    className="min-h-[48px] px-5 bg-slate-100 hover:bg-slate-200 text-slate-900 text-sm font-bold rounded-2xl transition-all cursor-pointer flex items-center gap-2"
                  >
                    <CalendarCheck className="w-4 h-4 text-[#004b97]" />
                    <span>무료 방문실측 예약</span>
                  </button>
                </div>

                <p className="text-xs text-slate-500">
                  수도권 직영 원데이 시공팀 · 1:1 전담 매니저 · 출장비 0원 무료 레이저 실측
                </p>
              </div>

              {/* Right Real Architectural Visual Collage + Official Brand Card */}
              <div className="lg:col-span-6 space-y-3">
                <div className="relative rounded-3xl overflow-hidden border border-slate-200 aspect-[16/10] bg-slate-100 shadow-sm">
                  <img
                    src="/assets/aistudio/image_543783de.png"
                    alt="JS WINDOW LX 정품 창호 시공 완료 아파트 거실"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-md rounded-2xl px-4 py-3 border border-slate-200/80 flex items-center justify-between gap-3">
                    <div>
                      <div className="text-[11px] font-bold text-[#004b97]">화성 창호&amp;유리 직영공장 · 논스톱 생산</div>
                      <div className="text-xs sm:text-sm font-extrabold text-slate-900">
                        LX글라스 · LX Z:IN 공식 인증 정품 창호
                      </div>
                    </div>
                    <a
                      href={COMPANY_INFO.blogUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold text-[#004b97] hover:underline shrink-0 cursor-pointer"
                    >
                      시공사례 블로그 ›
                    </a>
                  </div>
                </div>

                {/* Official JS WINDOW Brand Promise Strip (uploaded js_window_og visual + 4 Stats) */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-stretch">
                  <div className="sm:col-span-5 rounded-2xl overflow-hidden border border-slate-200 bg-[#f4f4ef] flex items-center justify-center">
                    <img
                      src="/assets/aistudio/js_window_og_logo.png"
                      alt="JS WINDOW 창호&유리 추가마진은 0, 창호&유리공장 보유"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="sm:col-span-7 grid grid-cols-2 gap-2.5">
                    <div className="bg-slate-50 rounded-2xl border border-slate-200/80 p-3 text-center flex flex-col justify-center">
                      <strong className="block text-sm font-black text-[#004b97]">추가마진 0</strong>
                      <span className="text-[11px] text-slate-500">창호·유리 공장 직거래</span>
                    </div>
                    <div className="bg-slate-50 rounded-2xl border border-slate-200/80 p-3 text-center flex flex-col justify-center">
                      <strong className="block text-sm font-black text-slate-900">08시~18시</strong>
                      <span className="text-[11px] text-slate-500">원데이 당일 마감</span>
                    </div>
                    <div className="bg-slate-50 rounded-2xl border border-slate-200/80 p-3 text-center flex flex-col justify-center">
                      <strong className="block text-sm font-black text-slate-900">100% 정품</strong>
                      <span className="text-[11px] text-slate-500">보강재·롤러 비품 차단</span>
                    </div>
                    <div className="bg-slate-50 rounded-2xl border border-slate-200/80 p-3 text-center flex flex-col justify-center">
                      <strong className="block text-sm font-black text-emerald-700 tabular-nums">10년 보증</strong>
                      <span className="text-[11px] text-slate-500">제조+시공 듀얼 책임</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. CORE COMPETITIVENESS + TARGET PACKAGES + ALL-INCLUSIVE BENEFITS (#benefit) */}
        <section id="benefit" className="py-16 sm:py-20 bg-slate-50/70 border-b border-slate-200/80">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
            {/* 3대 본원적 경쟁력 (PDF Page 3) */}
            <div>
              <div className="max-w-2xl mb-8">
                <p className="text-[11px] font-black tracking-[0.2em] text-[#004b97] uppercase mb-2">
                  STANDARD BRAND PROMISE
                </p>
                <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-snug">
                  타협 없는 원칙,<br />
                  <span className="text-[#004b97]">JS WINDOW 3대 본원적 경쟁력</span>
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <article className="bg-white rounded-3xl border border-slate-200 p-6 space-y-2.5">
                  <div className="text-xs font-black text-[#004b97]">01 · TRANSPARENT PRICE</div>
                  <h3 className="text-lg font-black text-slate-900">추가금 0원 완벽 정찰제</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    운반·사다리차 양중, 기존 창 철거, 폐기물 처리, 시공비 잔액까지 모두 포함된 투명한 견적 시스템으로 고무줄 견적을 원천 차단합니다.
                  </p>
                </article>
                <article className="bg-white rounded-3xl border border-slate-200 p-6 space-y-2.5">
                  <div className="text-xs font-black text-[#004b97]">02 · 100% GENUINE PARTS</div>
                  <h3 className="text-lg font-black text-slate-900">100% LX 정품 보장</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    프레임 내부 보강대, 롤러, 가스켓 등 눈에 보이지 않는 부자재까지 대기업 스탠다드 정품 부자재만 적용하여 비품 혼용을 원천 차단합니다.
                  </p>
                </article>
                <article className="bg-white rounded-3xl border border-slate-200 p-6 space-y-2.5">
                  <div className="text-xs font-black text-emerald-700">03 · ONE-DAY &amp; DUAL WARRANTY</div>
                  <h3 className="text-lg font-black text-slate-900">원데이 시공 &amp; 10년 보증</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    아침 8시 철저한 보양·철거 시작부터 저녁 6시 완벽 마감까지 단 하루! 제조+시공 듀얼 책임보증과 10년 무상 A/S를 보장합니다.
                  </p>
                </article>
              </div>
            </div>

            {/* 고객 맞춤 2대 솔루션 패키지 [S1] & [S2] (PDF Page 3) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white rounded-3xl border border-blue-200 p-6 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <span className="text-[11px] font-black text-[#004b97] uppercase tracking-wider">
                    SOLUTION 01 · 구축 실거주 교체군
                  </span>
                  <h3 className="text-lg sm:text-xl font-black text-slate-900">
                    살고 있는 집, 외풍·소음 즉각 해결 원데이 패키지
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    이사 없이 거주 중에도 가구·바닥 100% 풀 보양 후 아침 8시부터 저녁 6시까지 당일 시공·클린 마감하여 그날 저녁부터 따뜻하게 생활합니다.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setCustMessage('[구축 실거주 원데이 교체 패키지 문의]\n• 현재 거주 중이며, 가구 보양 및 당일 완공 실측 상담 요청드립니다.');
                    scrollToSection('consult');
                  }}
                  className="min-h-[42px] px-4 rounded-xl bg-blue-50 hover:bg-blue-100 text-[#004b97] text-xs font-extrabold transition-colors cursor-pointer self-start flex items-center gap-1.5"
                >
                  <span>실거주 원데이 상담 신청</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="bg-white rounded-3xl border border-slate-200 p-6 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <span className="text-[11px] font-black text-slate-600 uppercase tracking-wider">
                    SOLUTION 02 · 이사 · 입주 전 올수리 패키지
                  </span>
                  <h3 className="text-lg sm:text-xl font-black text-slate-900">
                    매매·입주 전 공정 맞춤 올수리 &amp; 단납기 패키지
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    도배·마루·목공 일정에 차질 없도록 창호&amp;유리공장 논스톱 직생산으로 정확한 날짜에 출고·시공하며, 확실한 10년 A/S 보증서를 발급합니다.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setCustMessage('[이사·입주 전 올수리 패키지 문의]\n• 입주 전 인테리어 공정 일정에 맞춘 창호 교체 실측 상담 요청드립니다.');
                    scrollToSection('consult');
                  }}
                  className="min-h-[42px] px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-extrabold transition-colors cursor-pointer self-start flex items-center gap-1.5"
                >
                  <span>입주 전 올수리 일정 상담</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* 4대 기본 포함 서비스 카드 */}
            <div>
              <div className="mb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <h3 className="text-lg sm:text-xl font-black text-slate-900">
                    처음 안내한 견적에 모두 포함된 4대 기본 혜택
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    시공비, 방충망 전창, 사다리차 양중, 폐자재 철거 처리까지 추가금 없이 포함됩니다.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {KY_INCLUDED_BENEFITS.map((ben) => (
                  <article
                    key={ben.id}
                    className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden flex flex-col"
                  >
                    <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                      <img
                        src={ben.image}
                        alt={ben.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                      <div>
                        <div className="text-[11px] font-extrabold text-[#004b97] mb-1">
                          {ben.badge}
                        </div>
                        <h4 className="text-sm font-extrabold text-slate-900">{ben.title}</h4>
                        <p className="text-xs text-slate-500 leading-relaxed mt-1">{ben.desc}</p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. TRANSPARENT PRICE TABLE & 3-SECOND AUTO QUOTE (#price — PDF Page 5) */}
        <section id="price" className="py-16 sm:py-20 bg-white border-b border-slate-200/80">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-[11px] font-black tracking-[0.2em] text-[#004b97] uppercase mb-2">
                  3-SECOND AUTO ESTIMATE · TRANSPARENT PRICING
                </p>
                <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-snug">
                  평형별 3초 자동 견적,<br />
                  <span className="text-[#004b97]">추가금 0원 완벽 정찰제</span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-2">
                  어려운 창호 기술 용어 없이, 평형 버튼 클릭만으로 철거비·양중비·시공비가 모두 포함된 예상 견적을 바로 확인하세요.
                </p>
              </div>

              {/* Scope Toggle */}
              <div className="inline-flex p-1 bg-slate-100 rounded-2xl self-start">
                <button
                  type="button"
                  onClick={() => setPriceScope('all')}
                  className={`min-h-[42px] px-4 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    priceScope === 'all'
                      ? 'bg-white text-[#004b97] shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  세대 전체 올교체
                </button>
                <button
                  type="button"
                  onClick={() => setPriceScope('external')}
                  className={`min-h-[42px] px-4 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    priceScope === 'external'
                      ? 'bg-white text-[#004b97] shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  발코니 외창 교체
                </button>
              </div>
            </div>

            {/* 3초 원클릭 평형대 선택 바 (20평대 / 30평대 / 40평대 — PDF Page 5) */}
            {(() => {
              const tierMap = {
                '20s': { label: '20평대 (24평 기준)', plan: TRANSPARENT_PRICE_PLANS[0] },
                '30s': { label: '30평대 (32평 기준)', plan: TRANSPARENT_PRICE_PLANS[1] },
                '40s': { label: '40평대 (48평 기준)', plan: TRANSPARENT_PRICE_PLANS[3] }
              };
              const selectedTier = tierMap[quickTier];
              const selectedRange =
                priceScope === 'all' ? selectedTier.plan.allRange : selectedTier.plan.externalRange;

              return (
                <div className="mb-8 bg-slate-50 rounded-3xl border border-slate-200 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                  <div className="space-y-3">
                    <div className="text-xs font-extrabold text-[#004b97]">
                      평형대 버튼 클릭 · 3초 즉시 확인
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {(
                        [
                          { id: '20s', text: '20평대' },
                          { id: '30s', text: '30평대' },
                          { id: '40s', text: '40평대' }
                        ] as const
                      ).map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setQuickTier(t.id)}
                          className={`min-h-[44px] px-5 rounded-xl text-sm font-extrabold transition-all cursor-pointer ${
                            quickTier === t.id
                              ? 'bg-[#004b97] text-white shadow-sm'
                              : 'bg-white border border-slate-200 text-slate-700 hover:border-[#004b97]'
                          }`}
                        >
                          {t.text}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 bg-white rounded-2xl border border-slate-200/80 px-5 py-4">
                    <div>
                      <div className="text-xs text-slate-500">
                        {selectedTier.label} · {priceScope === 'all' ? '전체 올교체' : '발코니 외창'} · 철거·양중·시공 포함
                      </div>
                      <div className="text-2xl font-black text-[#004b97] mt-0.5 tabular-nums">
                        {selectedRange}원
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        초기 부담을 줄이는 주요 카드사 무이자 분할결제 지원
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handlePlanSelect(selectedTier.plan.pyeong, selectedRange)}
                      className="min-h-[46px] px-5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0 flex items-center justify-center gap-1.5"
                    >
                      <span>이 조건 무료 실측</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })()}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {TRANSPARENT_PRICE_PLANS.map((plan) => {
                const displayRange = priceScope === 'all' ? plan.allRange : plan.externalRange;
                return (
                  <article
                    key={plan.id}
                    className={`rounded-3xl border p-5 sm:p-6 flex flex-col justify-between gap-5 transition-all ${
                      plan.popular
                        ? 'border-[#004b97] bg-blue-50/30 shadow-sm ring-1 ring-[#004b97]/20'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-base font-black text-slate-900">{plan.label}</span>
                        {plan.popular && (
                          <span className="text-[11px] font-extrabold text-[#004b97]">최다 시공</span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500">{plan.sublabel}</p>

                      <div className="pt-2 border-t border-slate-200/70">
                        <div className="text-[11px] text-slate-500">
                          {priceScope === 'all' ? '전체 올교체 예상' : '발코니 외창 예상'} (부가세·시공 포함)
                        </div>
                        <div className="text-xl sm:text-2xl font-black text-[#004b97] mt-1 tabular-nums">
                          {displayRange}원
                        </div>
                        <div className="text-[11px] text-slate-500 mt-1 flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          <span>{plan.duration}</span>
                        </div>
                      </div>

                      <ul className="space-y-1.5 pt-2">
                        {plan.includes.map((inc) => (
                          <li key={inc} className="text-xs text-slate-700 flex items-start gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => handlePlanSelect(plan.pyeong, displayRange)}
                      className={`w-full min-h-[44px] rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                        plan.popular
                          ? 'bg-[#004b97] hover:bg-[#003d7c] text-white'
                          : 'bg-slate-900 hover:bg-slate-800 text-white'
                      }`}
                    >
                      <span>이 평형 무료 실측 신청</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </article>
                );
              })}
            </div>

            <p className="text-xs text-slate-500 mt-5 text-center">
              ※ 위 금액은 표준 아파트 구조 기준 예상 범위이며, 창 개수·확장 여부·층수에 따라 무료 방문실측 후 투명하게 확정됩니다.
            </p>
          </div>
        </section>

        {/* 4. BREAK CTA BAND */}
        <section className="bg-slate-900 text-white py-10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <h3 className="text-xl sm:text-2xl font-black">우리 집 창호, 얼마인지 궁금하시죠?</h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">
                간단한 정보만 남기면 화성 본사 전담 팀장이 방문 실측 일정과 정확한 정찰 견적을 안내합니다.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenSurveyModal()}
              className="min-h-[48px] px-6 bg-white hover:bg-slate-100 text-slate-900 text-sm font-extrabold rounded-2xl transition-colors cursor-pointer flex items-center justify-center gap-1.5 shrink-0"
            >
              <span>무료 방문실측 예약</span>
              <ArrowRight className="w-4 h-4 text-[#004b97]" />
            </button>
          </div>
        </section>

        {/* 5. NUMBERS / TRUST SECTION (36window.com numbers block) */}
        <section className="py-16 sm:py-20 bg-white border-b border-slate-200/80">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="mb-10">
              <p className="text-[11px] font-black tracking-[0.2em] text-[#004b97] uppercase mb-2">
                TRUST IN NUMBERS
              </p>
              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-snug">
                숫자로 보여드리는<br />
                JS WINDOW의 약속
              </h2>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-slate-50 rounded-3xl border border-slate-200/80 p-6">
                <strong className="block text-3xl sm:text-4xl font-black text-[#004b97] tabular-nums">
                  1000+
                </strong>
                <span className="block text-xs sm:text-sm font-bold text-slate-700 mt-2">
                  누적 상담 및 시공 실적
                </span>
              </div>
              <div className="bg-slate-50 rounded-3xl border border-slate-200/80 p-6">
                <strong className="block text-3xl sm:text-4xl font-black text-slate-900 tabular-nums">
                  10년
                </strong>
                <span className="block text-xs sm:text-sm font-bold text-slate-700 mt-2">
                  정품 프로파일·복층유리 보증
                </span>
              </div>
              <div className="bg-slate-50 rounded-3xl border border-slate-200/80 p-6">
                <strong className="block text-3xl sm:text-4xl font-black text-slate-900 tabular-nums">
                  99.6%
                </strong>
                <span className="block text-xs sm:text-sm font-bold text-slate-700 mt-2">
                  고객 시공 만족도
                </span>
              </div>
              <div className="bg-slate-50 rounded-3xl border border-slate-200/80 p-6">
                <strong className="block text-3xl sm:text-4xl font-black text-emerald-700 tabular-nums">
                  28년+
                </strong>
                <span className="block text-xs sm:text-sm font-bold text-slate-700 mt-2">
                  본사 출신 운영 경력
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 5.5 OFFICIAL LX Z:IN VUE FRAME PRODUCT LINEUP (#products) */}
        <section id="products" className="py-16 sm:py-20 bg-white border-b border-slate-200/80">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl">
                <p className="text-[11px] font-black tracking-[0.2em] text-[#004b97] uppercase mb-2">
                  LX Z:IN WINDOW · VUE FRAME 2026 LINEUP
                </p>
                <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-snug">
                  일상을 지키는 고품질 기능성 창호,<br />
                  <span className="text-[#004b97]">LX Z:IN 뷰프레임 전 제품군</span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                  슬림해진 프레임 두께만큼 더 넓어진 뷰와 다중챔버 단열, Non 실리콘 유리 마감, 베젤리스 디자인을 갖춘 2026 LX Z:IN 뷰프레임 정품을 직영 공급합니다.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <a
                  href="/assets/aistudio/2026_________b668f7d6.pdf"
                  download="2026_LX_ZIN_뷰프레임_공식카탈로그.pdf"
                  className="min-h-[42px] px-4 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-800 text-xs font-bold flex items-center gap-1.5 transition-colors"
                >
                  <FileDown className="w-4 h-4 text-[#004b97]" />
                  <span>카탈로그 PDF</span>
                </a>
                <button
                  type="button"
                  onClick={() => scrollToSection('spec')}
                  className="min-h-[42px] px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>기본 사양·스펙 보기</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* 6 LX Z:IN Vue Frame Product Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {PRODUCTS_DATA.filter((p) => p.category !== 'glass').map((prod) => (
                <article
                  key={prod.id}
                  className="bg-slate-50/70 rounded-3xl border border-slate-200 overflow-hidden flex flex-col justify-between hover:border-blue-300 transition-all"
                >
                  <div>
                    {prod.image && (
                      <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
                        <img
                          src={prod.image}
                          alt={prod.name}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                          <span className="px-2.5 py-1 rounded-lg bg-slate-900/85 text-white text-[10px] font-bold">
                            {prod.categoryName}
                          </span>
                          {prod.bezelLess && (
                            <span className="px-2.5 py-1 rounded-lg bg-[#004b97] text-white text-[10px] font-bold">
                              베젤리스
                            </span>
                          )}
                        </div>
                      </div>
                    )}
                    <div className="p-5 space-y-2.5">
                      <h3 className="text-base font-black text-slate-900 leading-snug">
                        {prod.name}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                        {prod.tagline}
                      </p>
                      <div className="pt-2 border-t border-slate-200/70 space-y-1 text-[11px]">
                        <div className="flex justify-between gap-2">
                          <span className="text-slate-500">프레임 규격</span>
                          <span className="font-bold text-slate-800 text-right">{prod.thickness}</span>
                        </div>
                        <div className="flex justify-between gap-2">
                          <span className="text-slate-500">유리 두께</span>
                          <span className="font-bold text-[#004b97] text-right">{prod.glassThickness}</span>
                        </div>
                      </div>
                      <ul className="space-y-1 pt-1.5">
                        {prod.keyFeatures.slice(0, 2).map((feat) => (
                          <li key={feat} className="text-[11px] text-slate-600 flex items-start gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#004b97] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="px-5 pb-5">
                    <button
                      type="button"
                      onClick={() => {
                        setCustMessage(
                          `[LX Z:IN 뷰프레임 제품 상담]\n• 관심 제품: ${prod.name}\n• 무료 레이저 방문실측 및 맞춤 견적 안내 부탁드립니다.`
                        );
                        setFormSubmitted(false);
                        scrollToSection('consult');
                      }}
                      className="w-full min-h-[40px] rounded-xl bg-white border border-slate-200 hover:border-[#004b97] hover:text-[#004b97] text-slate-900 text-xs font-bold transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <span>이 제품 견적 상담</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* Space Application Guide + Handles & 12 Color Sheets Summary */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              <div className="lg:col-span-6 bg-slate-50/70 rounded-3xl border border-slate-200 p-5 sm:p-6 flex flex-col justify-between gap-4">
                <div>
                  <div className="text-[11px] font-black text-[#004b97] uppercase tracking-wider">
                    SPACE APPLICATION MAP
                  </div>
                  <h3 className="text-lg font-black text-slate-900 mt-1">
                    공간별 LX Z:IN 뷰프레임 적용 안내
                  </h3>
                  <p className="text-xs text-slate-600 mt-1">
                    전면·후면 발코니 확장/비확장, 실내창, 분합문(F-230WS), 여닫이도어(F-TD140S), 세탁실 여닫이창(F-TH60S/SH60S)까지 공간에 딱 맞게 구성합니다.
                  </p>
                </div>
                <div className="bg-white rounded-2xl border border-slate-200 p-2.5">
                  <img
                    src="/assets/lx-vueframe/vue-space-map.jpg"
                    alt="LX Z:IN 뷰프레임 공간별 적용 가능 제품"
                    loading="lazy"
                    className="w-full h-auto rounded-xl object-contain"
                  />
                </div>
              </div>

              <div className="lg:col-span-6 bg-slate-50/70 rounded-3xl border border-slate-200 p-5 sm:p-6 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="text-[11px] font-black text-[#004b97] uppercase tracking-wider">
                        HANDLE &amp; COLOR SHEET
                      </div>
                      <h3 className="text-lg font-black text-slate-900 mt-0.5 flex items-center gap-1.5">
                        <Palette className="w-4 h-4 text-[#004b97]" />
                        <span>항균 핸들 3대 라인 &amp; 컬러 시트 12종</span>
                      </h3>
                    </div>
                    <span className="text-[11px] font-bold text-slate-500">ISO 22196 항균</span>
                  </div>

                  {/* 3 Handle Lines */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {LX_VUEFRAME_HANDLES.map((h) => (
                      <div key={h.id} className="bg-white rounded-2xl border border-slate-200/80 p-3">
                        <div className="text-xs font-extrabold text-slate-900">{h.name}</div>
                        <div className="text-[10px] font-bold text-[#004b97] mt-0.5">{h.badge}</div>
                      </div>
                    ))}
                  </div>

                  {/* 12 Color Swatches */}
                  <div className="bg-white rounded-2xl border border-slate-200/80 p-4 space-y-2.5">
                    <div className="text-[11px] font-bold text-slate-700">
                      내부 컬러 시트 12종 (화이트 · 우드 · 모던 다크) + 외부 ASA(D/Brown)
                    </div>
                    <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                      {LX_VUEFRAME_COLOR_SHEETS.interior.map((c) => (
                        <div key={c.code} className="text-center">
                          <div
                            className="w-full h-7 rounded-lg border border-slate-300/70 shadow-inner"
                            style={{ backgroundColor: c.hex }}
                            title={`${c.name} (${c.code})`}
                          />
                          <div className="text-[10px] font-semibold text-slate-700 mt-1 truncate">
                            {c.name}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* 4 Official LX Z:IN Awards */}
                <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-slate-200/70">
                  {LX_ZIN_AWARDS.map((aw) => (
                    <div key={aw.title} className="bg-white rounded-xl border border-slate-200/80 px-3 py-2.5">
                      <div className="text-[10px] font-bold text-slate-400">{aw.year} · {aw.title}</div>
                      <div className="text-[11px] font-extrabold text-slate-900 mt-0.5">{aw.detail}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. SPECIFICATION SECTION (#spec — 36window.com signature 3-card spec grid) */}
        <section id="spec" className="py-16 sm:py-20 bg-slate-50/70 border-b border-slate-200/80">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mb-10">
              <p className="text-[11px] font-black tracking-[0.2em] text-[#004b97] uppercase mb-2">
                SPECIFICATION
              </p>
              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-snug">
                창호 성능을 좌우하는<br />
                <span className="text-[#004b97]">LX Z:IN 뷰프레임 기본 사양</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
              {/* Card 1: FRAME 60–285mm with room-by-room table */}
              <article className="bg-white rounded-3xl border border-slate-200 p-6 flex flex-col justify-between gap-4">
                <div>
                  <span className="text-[11px] font-black tracking-widest text-[#004b97] uppercase">
                    FRAME · VUE FRAME
                  </span>
                  <h3 className="text-lg font-extrabold text-slate-900 mt-1">창틀 두께 (바 폭)</h3>
                  <div className="text-4xl font-black text-slate-900 mt-3 tabular-nums">
                    60–285<span className="text-lg font-bold text-slate-500 ml-1">mm</span>
                  </div>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    공간과 확장 여부에 맞춰 다중챔버 단열·Non 실리콘 마감의 LX Z:IN 뷰프레임 정품 바를 적용합니다.
                  </p>
                </div>

                <dl className="divide-y divide-slate-100 border-t border-slate-100 text-xs pt-2">
                  {FRAME_SPECS_LIST.map((row) => (
                    <div key={row.space} className="py-2 flex items-center justify-between gap-2">
                      <dt className="font-semibold text-slate-500">{row.space}</dt>
                      <dd className="font-bold text-slate-900 text-right">{row.spec}</dd>
                    </div>
                  ))}
                </dl>
              </article>

              {/* Card 2: GLASS 26T with Single vs Double Low-E comparison */}
              <article className="bg-white rounded-3xl border border-slate-200 p-6 flex flex-col justify-between gap-4">
                <div>
                  <span className="text-[11px] font-black tracking-widest text-[#004b97] uppercase">
                    GLASS · 26mm
                  </span>
                  <h3 className="text-lg font-extrabold text-slate-900 mt-1">유리 두께</h3>
                  <div className="text-4xl font-black text-[#004b97] mt-3 tabular-nums">
                    26<span className="text-lg font-bold text-slate-500 ml-1">T</span>
                  </div>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    뷰프레임 26mm 규격에 맞춘 LX글라스 정품 로이·더블로이 복층유리와 G.M.S 일체형 단열간봉·아르곤 충진으로 열 손실과 결로를 최소화합니다.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-slate-100">
                  <div className="bg-slate-50 rounded-2xl p-3">
                    <div className="text-[11px] font-bold text-slate-600 mb-2">일반 로이 (1겹)</div>
                    <div className="aspect-[4/3] bg-white rounded-xl p-1.5 flex items-center justify-center border border-slate-100">
                      <img
                        src={KY_GLASS_COMPARISON.singleLoe.image}
                        alt="일반 로이유리"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                  </div>
                  <div className="bg-blue-50/70 rounded-2xl p-3 border border-blue-200">
                    <div className="text-[11px] font-bold text-[#004b97] mb-2">더블로이 (2겹)</div>
                    <div className="aspect-[4/3] bg-white rounded-xl p-1.5 flex items-center justify-center border border-blue-100">
                      <img
                        src={KY_GLASS_COMPARISON.doubleLoe.image}
                        alt="더블로이 유리"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                  </div>
                </div>
              </article>

              {/* Card 3: INSTALL AIR TIGHT */}
              <article className="bg-white rounded-3xl border border-slate-200 p-6 flex flex-col justify-between gap-4">
                <div>
                  <span className="text-[11px] font-black tracking-widest text-[#004b97] uppercase">
                    INSTALL
                  </span>
                  <h3 className="text-lg font-extrabold text-slate-900 mt-1">기밀 시공</h3>
                  <div className="mt-3 inline-flex items-center gap-2 text-2xl sm:text-3xl font-black text-emerald-700 tracking-tight">
                    <span>AIR TIGHT</span>
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    레이저 수평 정렬, 고밀도 우레탄폼 빈틈없는 충진, 전용 실리콘 코킹 마감까지 본사 정규직 시공팀이 단계별로 검수합니다.
                  </p>
                </div>

                <div className="rounded-2xl overflow-hidden border border-slate-200 aspect-[16/10] bg-slate-100">
                  <img
                    src="/assets/kywindow/cases/case-foam-insul.jpg"
                    alt="기밀 우레탄폼 및 실리콘 마감 시공"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </article>
            </div>

            {/* G.M.S 일체형 단열간봉 기술자료 (유리 간봉 전용) */}
            <div className="mt-6">
              <GmsSpacerTechCard />
            </div>
          </div>
        </section>

        {/* 7. ONE-STOP CONSTRUCTION PROCESS + B2C & B2R INFRASTRUCTURE (#process — PDF Pages 2, 7, 8) */}
        <section id="process" className="py-16 sm:py-20 bg-white border-b border-slate-200/80">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
            <div>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <p className="text-[11px] font-black tracking-[0.2em] text-[#004b97] uppercase mb-2">
                    1-DAY TRANSPARENT PROCESS
                  </p>
                  <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-snug">
                    아침 8시 보양부터 저녁 6시 완공까지<br />
                    <span className="text-[#004b97]">원스톱 직영 시공 프로세스</span>
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onSwitchToApp('process')}
                  className="min-h-[42px] px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-800 transition-colors cursor-pointer self-start sm:self-auto flex items-center gap-1.5"
                >
                  <PlayCircle className="w-4 h-4 text-[#004b97]" />
                  <span>화성공장 CNC·유리 13단계 공정 보기</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {processSteps.map((p) => (
                  <article
                    key={p.step}
                    className="bg-slate-50/80 rounded-2xl border border-slate-200/80 p-5 space-y-2"
                  >
                    <div className="text-xs font-black text-[#004b97] tabular-nums">STEP {p.step}</div>
                    <h3 className="text-base font-extrabold text-slate-900">{p.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{p.desc}</p>
                  </article>
                ))}
              </div>
            </div>

            {/* B2C 직영 & B2R 인테리어/도매 상생 인프라 (PDF Pages 2 & 7) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <article className="bg-slate-50 rounded-3xl border border-slate-200 p-6 sm:p-7 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs font-black text-[#004b97] uppercase">
                    <Factory className="w-4 h-4" />
                    <span>B2C DIRECT SERVICE · 고객 직영</span>
                  </div>
                  <h3 className="text-xl font-black text-slate-900">
                    창호&amp;유리공장 동시 보유 · 논스톱 직영 시공
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#004b97] shrink-0 mt-0.5" />
                      <span>수도권 직영 원데이 시공팀 &amp; 1:1 전담 매니저 배정</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#004b97] shrink-0 mt-0.5" />
                      <span>시공 전·후 Before &amp; After 진성 후기 리워드 사은품 증정</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#004b97] shrink-0 mt-0.5" />
                      <span>노후 구축 아파트 단지 공동구매 &amp; 구경하는 집 특별 혜택</span>
                    </li>
                  </ul>
                </div>
                <a
                  href={COMPANY_INFO.blogUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-5 rounded-xl bg-white border border-slate-200 hover:border-[#004b97] text-xs font-bold text-slate-900 transition-colors cursor-pointer self-start flex items-center gap-1.5"
                >
                  <span>JS WINDOW 블로그 시공사례 갤러리 보기</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#004b97]" />
                </a>
              </article>

              <article className="bg-slate-900 text-white rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs font-black text-sky-400 uppercase">
                    <Handshake className="w-4 h-4" />
                    <span>B2R PARTNER NETWORK · 인테리어·도매 제휴</span>
                  </div>
                  <h3 className="text-xl font-black text-white">
                    인테리어 업체·디자이너 상생 도매 직거래
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                      <span>화성 직영 창호&amp;유리공장 직거래 투명 도매 단가 공급</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                      <span>LX글라스 · LX Z:IN 100% 정품 인증 및 단납기 출고 지원</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                      <span>지역 인테리어·리모델링 파트너사 전담 실측·시공 협업</span>
                    </li>
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={handlePartnerConsult}
                  className="min-h-[44px] px-5 rounded-xl bg-white hover:bg-slate-100 text-slate-900 text-xs font-extrabold transition-colors cursor-pointer self-start flex items-center gap-1.5"
                >
                  <span>B2R 제휴 · 도매 단가 문의하기</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#004b97]" />
                </button>
              </article>
            </div>
          </div>
        </section>

        {/* 8. LX GLASS OFFICIAL CERTIFICATION & WARRANTY (#cert) */}
        <section id="cert" className="py-16 sm:py-20 bg-slate-50/70 border-b border-slate-200/80">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
            <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-5">
                <p className="text-[11px] font-black tracking-[0.2em] text-[#004b97] uppercase">
                  LX GLASS OFFICIAL CERTIFICATION
                </p>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-snug">
                  LX글라스가 공식 인증한<br />
                  <span className="text-[#004b97]">직영 창호·유리 전문 대리점</span>입니다
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  JS WINDOW({COMPANY_INFO.legalName})는 엄격한 설비 및 품질 심사를 통과하여 LX글라스 정품 복층유리와 창호 가공 기준에 적합함을 인증받은 직영 제조 기업입니다.
                </p>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs">
                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                    <dt className="text-slate-500 font-semibold">인증 구분</dt>
                    <dd className="font-extrabold text-slate-900 mt-0.5">LX글라스 공식 인증 직영 가공</dd>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                    <dt className="text-slate-500 font-semibold">인증번호</dt>
                    <dd className="font-extrabold text-[#004b97] mt-0.5 tabular-nums">{COMPANY_INFO.lxCertNumber}</dd>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                    <dt className="text-slate-500 font-semibold">직영 공장 규모</dt>
                    <dd className="font-extrabold text-slate-900 mt-0.5">화성 본사 {COMPANY_INFO.stats.factoryArea}</dd>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                    <dt className="text-slate-500 font-semibold">사후 품질보증</dt>
                    <dd className="font-extrabold text-emerald-700 mt-0.5">최대 10년 무상 A/S · 품질보증</dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setWarrantyDialogOpen(true)}
                    className="min-h-[44px] px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    <ShieldCheck className="w-4 h-4 text-sky-400" />
                    <span>10년 품질보증 기준 보기</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onSwitchToApp('about')}
                    className="min-h-[44px] px-4 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 transition-colors cursor-pointer"
                  >
                    전체 인증서·성적서 보기 ›
                  </button>
                </div>
              </div>

              {/* Clickable Certificates Preview Grid */}
              <div className="lg:col-span-5 grid grid-cols-2 gap-3">
                {QUALITY_CERTIFICATES.filter((c) => c.image)
                  .slice(0, 4)
                  .map((cert) => (
                    <button
                      key={cert.id}
                      type="button"
                      onClick={() => cert.image && setZoomCertImg({ src: cert.image, title: cert.title })}
                      className="bg-slate-50 rounded-2xl border border-slate-200 p-2.5 text-left hover:border-[#004b97] transition-all cursor-pointer group"
                    >
                      <div className="aspect-[3/4] rounded-xl overflow-hidden bg-white border border-slate-100">
                        <img
                          src={cert.image}
                          alt={cert.title}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="text-[11px] font-bold text-slate-800 mt-2 truncate">
                        {cert.title}
                      </div>
                      <div className="text-[10px] text-slate-500 truncate">누르면 크게 보기</div>
                    </button>
                  ))}
              </div>
            </div>
          </div>
        </section>

        {/* 9. REAL CUSTOMER REVIEWS (#reviews — 36window.com review section) */}
        <section id="reviews" className="py-16 sm:py-20 bg-white border-b border-slate-200/80">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-[11px] font-black tracking-[0.2em] text-[#004b97] uppercase mb-2">
                  REAL CUSTOMER REVIEW
                </p>
                <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-snug">
                  실제 고객님의<br />
                  <span className="text-[#004b97]">생생한 시공 후기</span>
                </h2>
              </div>
              <a
                href={COMPANY_INFO.blogUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-[#004b97] hover:underline cursor-pointer self-start sm:self-auto"
              >
                JS WINDOW 블로그 시공 갤러리 보기 ›
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {visibleReviews.map((rev) => (
                <article
                  key={rev.id}
                  className="bg-slate-50/70 rounded-3xl border border-slate-200/80 p-5 sm:p-6 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="w-10 h-10 rounded-full bg-[#004b97] text-white font-black text-sm flex items-center justify-center shrink-0">
                          {rev.initial}
                        </span>
                        <div>
                          <div className="text-sm font-extrabold text-slate-900">{rev.author}</div>
                          <div className="text-[11px] text-slate-500">{rev.meta}</div>
                        </div>
                      </div>
                      <span className="text-xs font-black text-amber-600 flex items-center gap-0.5 tabular-nums shrink-0">
                        <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                        {rev.rating}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{rev.content}</p>
                  </div>

                  <div className="pt-3 border-t border-slate-200/70 flex flex-wrap gap-x-2.5 gap-y-1 text-[11px] font-semibold text-slate-500">
                    {rev.tags.map((tag, i) => (
                      <span key={tag}>
                        {i > 0 && <span className="mr-2.5 text-slate-300">·</span>}
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={() => setShowAllReviews(!showAllReviews)}
                className="min-h-[44px] px-6 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 transition-colors cursor-pointer"
              >
                {showAllReviews ? '후기 접기' : `고객 후기 ${CUSTOMER_REVIEWS.length - 3}건 더 보기`}
              </button>
            </div>
          </div>
        </section>

        {/* 10. FAQ SECTION (#faq) */}
        <section id="faq" className="py-16 sm:py-20 bg-slate-50/70 border-b border-slate-200/80">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10">
              <p className="text-[11px] font-black tracking-[0.2em] text-[#004b97] uppercase mb-2">
                FAQ
              </p>
              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
                자주 묻는 질문
              </h2>
            </div>

            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {FAQS_DATA.map((item, idx) => {
                const open = openFaqIdx === idx;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(open ? null : idx)}
                      className="w-full py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                    >
                      <span className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-[#004b97] transition-colors">
                        {item.question}
                      </span>
                      {open ? (
                        <ChevronUp className="w-5 h-5 text-[#004b97] shrink-0" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                      )}
                    </button>
                    {open && (
                      <div className="pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 12. DIRECT CONSULTATION FORM (#consult — 36window.com bottom consult section) */}
        <section id="consult" className="py-16 sm:py-20 bg-slate-50/70">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-5 space-y-4">
                <p className="text-[11px] font-black tracking-[0.2em] text-[#004b97] uppercase">
                  FREE ON-SITE MEASUREMENT
                </p>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-snug">
                  우리 집 창호,<br />
                  <span className="text-[#004b97]">지금 상담해 보세요</span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  희망 평형과 시공 범위를 남겨주시면 화성 본사 수석 실측 팀장이 30분 내로 연락드려 무료 방문실측 일정을 안내해 드립니다.
                </p>

                <div className="pt-3 border-t border-slate-100 space-y-2 text-xs">
                  <div className="font-bold text-slate-900">{COMPANY_INFO.legalName} 직영 상담센터</div>
                  <a
                    href={`tel:${COMPANY_INFO.mobilePhone.replace(/-/g, '')}`}
                    className="text-2xl font-black text-[#004b97] hover:underline block tabular-nums"
                  >
                    {COMPANY_INFO.mobilePhone}
                  </a>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <a
                      href={`tel:${COMPANY_INFO.mobilePhone.replace(/-/g, '')}`}
                      className="inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3.5 rounded-xl bg-[#004b97] hover:bg-[#003d7c] text-white text-xs font-bold transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>전화 연결</span>
                    </a>
                    <a
                      href="kakaotalk://"
                      onClick={handleKakaoLink}
                      className="inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3.5 rounded-xl bg-[#FEE500] hover:bg-[#f4dc00] text-[#191919] text-xs font-extrabold transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5 fill-[#191919]" />
                      <span>카톡 상담</span>
                    </a>
                  </div>
                  {kakaoNotice && (
                    <div className="p-2.5 rounded-xl bg-[#FEE500]/25 border border-[#FEE500] text-[11px] text-slate-800 leading-relaxed">
                      <strong className="font-extrabold text-slate-900">{COMPANY_INFO.mobilePhone}</strong> 번호가 복사되었습니다. 카카오톡에서 연락처로 친구 추가 후 바로 상담하실 수 있습니다.{' '}
                      <a
                        href={`sms:${COMPANY_INFO.mobilePhone.replace(/-/g, '')}`}
                        className="underline font-bold text-[#004b97]"
                      >
                        문자 상담
                      </a>
                    </div>
                  )}
                  <div className="text-slate-600 tabular-nums space-y-0.5">
                    <div>실측 직통: {COMPANY_INFO.mobilePhone} · F. {COMPANY_INFO.fax}</div>
                    <div>이메일: {COMPANY_INFO.email}</div>
                  </div>
                  <div className="text-slate-500 space-y-1 pt-1">
                    <div className="flex items-start gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                      <span><strong className="text-slate-700">사무실:</strong> {COMPANY_INFO.officeAddress}</span>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                      <span><strong className="text-slate-700">본사 공장:</strong> {COMPANY_INFO.factoryAddress}</span>
                    </div>
                  </div>
                  <div className="pt-3 border-t border-slate-200/80 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenConsultCenter('customer')}
                      className="min-h-[38px] px-3.5 rounded-xl bg-white border border-slate-200 hover:border-[#004b97] hover:text-[#004b97] text-slate-800 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <Search className="w-3.5 h-3.5 text-[#004b97]" />
                      <span>내 상담신청 조회</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenConsultCenter('admin')}
                      className="min-h-[38px] px-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <Lock className="w-3.5 h-3.5" />
                      <span>관리자 조회 화면</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                {formSubmitted ? (
                  <div className="h-full min-h-[300px] flex flex-col items-center justify-center text-center space-y-4 p-6 bg-slate-50 rounded-2xl border border-slate-200">
                    <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-extrabold text-slate-900">
                      무료 방문실측 상담이 접수되었습니다!
                    </h3>
                    {issuedReceiptCode && (
                      <div className="inline-flex flex-col items-center bg-blue-50 border border-blue-200 rounded-2xl px-6 py-2.5">
                        <span className="text-[11px] font-bold text-slate-500">접수번호</span>
                        <span className="font-mono text-base font-black text-[#004b97]">
                          {issuedReceiptCode}
                        </span>
                      </div>
                    )}
                    <p className="text-xs sm:text-sm text-slate-600 max-w-sm leading-relaxed">
                      입력하신 연락처(<strong className="text-slate-900 tabular-nums">{custPhone}</strong>)로
                      JS WINDOW 담당자가 신속히 연락드려 방문 일정을 안내해 드리겠습니다.
                    </p>
                    <div className="w-full max-w-md">
                      <NotificationDispatchCard notification={issuedNotification} />
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                      {issuedReceiptCode && (
                        <button
                          type="button"
                          onClick={() => onOpenConsultCenter('customer', issuedReceiptCode)}
                          className="min-h-[44px] px-5 bg-[#004b97] hover:bg-[#003d7c] text-white text-xs font-bold rounded-xl cursor-pointer flex items-center gap-1.5"
                        >
                          <Search className="w-3.5 h-3.5" />
                          <span>신청 내역 바로 조회하기</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          setFormSubmitted(false);
                          setIssuedReceiptCode('');
                          setIssuedNotification(null);
                          setCustName('');
                          setCustPhone('');
                          setCustRegion('');
                          setCustMessage('');
                        }}
                        className="min-h-[44px] px-5 bg-slate-900 text-white text-xs font-bold rounded-xl cursor-pointer"
                      >
                        추가 문의 작성하기
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleConsultSubmit} className="space-y-3.5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <label className="block space-y-1">
                        <span className="text-xs font-bold text-slate-700">성함 *</span>
                        <input
                          type="text"
                          required
                          value={custName}
                          onChange={(e) => setCustName(e.target.value)}
                          placeholder="홍길동"
                          className="w-full min-h-[44px] px-3.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#004b97]"
                        />
                      </label>
                      <label className="block space-y-1">
                        <span className="text-xs font-bold text-slate-700">연락처 *</span>
                        <input
                          type="tel"
                          required
                          value={custPhone}
                          onChange={(e) => setCustPhone(e.target.value)}
                          placeholder="010-1234-5678"
                          className="w-full min-h-[44px] px-3.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#004b97]"
                        />
                      </label>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <label className="block space-y-1">
                        <span className="text-xs font-bold text-slate-700">주거 형태</span>
                        <select
                          value={custType}
                          onChange={(e) => setCustType(e.target.value)}
                          className="w-full min-h-[44px] px-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#004b97]"
                        >
                          <option>아파트</option>
                          <option>주택</option>
                          <option>빌라·오피스텔</option>
                          <option>상가·사무실</option>
                        </select>
                      </label>
                      <label className="block space-y-1">
                        <span className="text-xs font-bold text-slate-700">지역</span>
                        <input
                          type="text"
                          value={custRegion}
                          onChange={(e) => setCustRegion(e.target.value)}
                          placeholder="경기도 화성시"
                          className="w-full min-h-[44px] px-3.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#004b97]"
                        />
                      </label>
                      <label className="block space-y-1">
                        <span className="text-xs font-bold text-slate-700">평형</span>
                        <input
                          type="text"
                          value={custSize}
                          onChange={(e) => setCustSize(e.target.value)}
                          placeholder="32평"
                          className="w-full min-h-[44px] px-3.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#004b97]"
                        />
                      </label>
                    </div>

                    <label className="block space-y-1">
                      <span className="text-xs font-bold text-slate-700">상담 내용</span>
                      <textarea
                        rows={4}
                        value={custMessage}
                        onChange={(e) => setCustMessage(e.target.value)}
                        placeholder="희망 시공 범위(전체교체/발코니 외창), 거주 여부, 희망 일정 등을 자유롭게 적어주세요."
                        className="w-full p-3.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#004b97] resize-y"
                      />
                    </label>

                    <div className="flex items-center justify-between gap-2 text-xs">
                      <label className="flex items-center gap-2 cursor-pointer text-slate-700 font-medium">
                        <input
                          type="checkbox"
                          required
                          checked={privacyAgree}
                          onChange={(e) => setPrivacyAgree(e.target.checked)}
                          className="accent-[#004b97] w-4 h-4"
                        />
                        <span>상담을 위한 개인정보 수집·이용에 동의합니다.</span>
                      </label>
                      <button
                        type="button"
                        onClick={() => setPrivacyDialogOpen(true)}
                        className="text-slate-500 underline hover:text-slate-800 cursor-pointer shrink-0"
                      >
                        보기
                      </button>
                    </div>

                    {formError && (
                      <p className="text-xs font-semibold text-red-600">{formError}</p>
                    )}

                    <button
                      type="submit"
                      disabled={formSubmitting}
                      className="w-full min-h-[48px] bg-[#004b97] hover:bg-[#003d7c] disabled:opacity-60 text-white text-sm font-extrabold rounded-xl transition-all active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2 shadow-sm"
                    >
                      <Send className="w-4 h-4" />
                      <span>{formSubmitting ? '접수 처리 중...' : '상담 신청하기'}</span>
                    </button>

                    <p className="text-[11px] text-slate-500 text-center">
                      접수된 내용은 상담 및 방문 실측 목적으로만 이용되며, 접수번호로 실시간 진행 현황을 조회하실 수 있습니다.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Corporate Footer */}
      <footer className="bg-white border-t border-slate-200 py-10 pb-24 sm:pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-6 text-xs text-slate-500">
          <div className="space-y-1.5">
            <div className="text-sm font-black text-slate-900">
              {COMPANY_INFO.name}
            </div>
            <div>
              대표이사 {COMPANY_INFO.ceo} · 사업자등록번호 {COMPANY_INFO.regNumber} · T. {COMPANY_INFO.mainPhone} · F. {COMPANY_INFO.fax} · M. {COMPANY_INFO.mobilePhone} · E. {COMPANY_INFO.email}
            </div>
            <div>사무실: {COMPANY_INFO.officeAddress} · 본사 공장: {COMPANY_INFO.factoryAddress}</div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onOpenConsultCenter('admin')}
              className="min-h-[42px] px-4 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-800 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5 text-[#004b97]" />
              <span>관리자 화면</span>
            </button>
            <a
              href={`tel:${COMPANY_INFO.mainPhone}`}
              className="min-h-[42px] px-4 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-900 text-xs font-bold flex items-center gap-1.5 tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#004b97]" />
              <span>{COMPANY_INFO.mainPhone}</span>
            </a>
          </div>
        </div>
      </footer>

      {/* Always-Visible Floating Quick Action Bar (PDF Page 5: 1:1 빠른 상담 & 무료 실측 상시 노출 + OG 링크 공유) */}
      <aside
        aria-label="빠른 상담 및 실측 예약"
        className="fixed bottom-4 right-4 z-40 flex items-center gap-2"
      >
        <button
          type="button"
          onClick={handleShareLink}
          className="h-11 px-3.5 rounded-full bg-white border border-slate-200 shadow-lg hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all active:scale-95"
          title="홈페이지 링크 복사 (카톡·단톡방 공유)"
        >
          <Share2 className="w-3.5 h-3.5 text-[#004b97]" />
          <span className="hidden sm:inline">{copiedToast ? '링크 복사됨!' : '공유'}</span>
        </button>
        <a
          href={`tel:${COMPANY_INFO.mobilePhone}`}
          className="h-11 px-4 rounded-full bg-slate-900 hover:bg-slate-800 text-white shadow-lg text-xs font-bold flex items-center gap-1.5 transition-all active:scale-95 tabular-nums"
        >
          <MessageCircle className="w-3.5 h-3.5 text-sky-400" />
          <span>1:1 빠른 상담</span>
        </a>
        <button
          type="button"
          onClick={() => onOpenSurveyModal()}
          className="h-11 px-4 rounded-full bg-[#004b97] hover:bg-[#003d7c] text-white shadow-lg text-xs font-extrabold flex items-center gap-1.5 cursor-pointer transition-all active:scale-95"
        >
          <CalendarCheck className="w-3.5 h-3.5" />
          <span>무료 실측 예약</span>
        </button>
      </aside>

      {/* Warranty Criteria Modal (36window.com warranty-dialog) */}
      {warrantyDialogOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-slate-950/60 backdrop-blur-xs"
          onClick={() => setWarrantyDialogOpen(false)}
        >
          <div
            className="bg-white rounded-t-3xl sm:rounded-3xl max-w-lg w-full max-h-[88vh] flex flex-col overflow-hidden shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-[#004b97]" />
                <h3 className="text-base font-extrabold text-slate-900">품질보증 기준 및 면책 사유</h3>
              </div>
              <button
                type="button"
                onClick={() => setWarrantyDialogOpen(false)}
                className="min-h-[44px] min-w-[44px] -mr-2 flex items-center justify-center text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 overflow-y-auto space-y-5 text-xs">
              <div>
                <h4 className="font-extrabold text-slate-900 mb-2.5">1. 항목별 품질보증 기간</h4>
                <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl overflow-hidden">
                  {WARRANTY_POLICY.items.map((w) => (
                    <div key={w.part} className="p-3 bg-white flex items-center justify-between gap-3">
                      <div>
                        <div className="font-bold text-slate-800">{w.part}</div>
                        <div className="text-[11px] text-slate-500 mt-0.5">{w.note}</div>
                      </div>
                      <span className="font-extrabold text-[#004b97] shrink-0">{w.period}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="font-extrabold text-slate-900 mb-2">2. 보증 제외(면책) 사유</h4>
                <ul className="space-y-1.5 text-slate-600 list-disc pl-4">
                  {WARRANTY_POLICY.exclusions.map((ex) => (
                    <li key={ex} className="leading-relaxed">{ex}</li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => setWarrantyDialogOpen(false)}
                className="w-full min-h-[44px] bg-slate-900 text-white font-bold rounded-xl cursor-pointer"
              >
                확인
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Privacy Policy Dialog */}
      {privacyDialogOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-slate-950/60 backdrop-blur-xs"
          onClick={() => setPrivacyDialogOpen(false)}
        >
          <div
            className="bg-white rounded-t-3xl sm:rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-slate-900">개인정보 수집·이용 안내</h3>
              <button
                type="button"
                onClick={() => setPrivacyDialogOpen(false)}
                className="text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="text-xs text-slate-600 space-y-2 leading-relaxed">
              <p>• 수집 항목: 성함, 연락처, 주거 형태, 지역, 평형 및 상담 문의 내용</p>
              <p>• 이용 목적: 창호 교체 견적 산출, 무료 방문실측 일정 안내 및 사후 고객 지원</p>
              <p>• 보유 기간: 상담 완료 후 1년 이내 파기 (법령상 보관 의무 제외)</p>
            </div>
            <button
              type="button"
              onClick={() => setPrivacyDialogOpen(false)}
              className="w-full min-h-[44px] bg-slate-900 text-white text-xs font-bold rounded-xl cursor-pointer"
            >
              닫기
            </button>
          </div>
        </div>
      )}

      {/* Certificate Zoom Lightbox */}
      {zoomCertImg && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs"
          onClick={() => setZoomCertImg(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
              <span className="text-sm font-extrabold text-slate-900">{zoomCertImg.title}</span>
              <button
                type="button"
                onClick={() => setZoomCertImg(null)}
                className="min-h-[40px] min-w-[40px] flex items-center justify-center text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 bg-slate-50 flex items-center justify-center max-h-[75vh] overflow-auto">
              <img
                src={zoomCertImg.src}
                alt={zoomCertImg.title}
                className="max-h-[68vh] w-auto object-contain rounded-xl"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
