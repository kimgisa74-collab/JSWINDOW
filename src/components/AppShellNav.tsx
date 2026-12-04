import React from 'react';
import { MainNavId, SubMenuId } from '../types';
import { COMPANY_INFO } from '../data/mockData';
import {
  Home,
  Factory,
  Images,
  Calculator,
  Building2,
  HeadphonesIcon,
  Menu,
  X,
  Phone,
  ChevronLeft,
  ChevronRight,
  CalendarCheck,
  Award,
  FileText,
  Layers,
  Globe,
  Smartphone,
  ClipboardList,
  Lock
} from 'lucide-react';

interface AppShellNavProps {
  activeNav: MainNavId;
  setActiveNav: (nav: MainNavId) => void;
  activeSubMenu: SubMenuId;
  setActiveSubMenu: (sub: SubMenuId) => void;
  estimateMode: 'board' | 'calc';
  setEstimateMode: (mode: 'board' | 'calc') => void;
  onOpenSurveyModal: () => void;
  onOpenConsultCenter: (tab: 'admin' | 'customer') => void;
  onSwitchToWeb: () => void;
  moreSheetOpen: boolean;
  setMoreSheetOpen: (open: boolean) => void;
}

const SCREEN_TITLES: Record<MainNavId, string> = {
  home: 'JS WINDOW',
  products: '제품 카탈로그',
  process: '직영 제작공정',
  portfolio: '시공사례 갤러리',
  estimate: '견적 · 셀프계산기',
  about: '회사소개 · 인증서',
  cs: '고객지원 · FAQ'
};

export const AppTopBar: React.FC<{
  activeNav: MainNavId;
  onGoHome: () => void;
  onOpenSurveyModal: () => void;
  onOpenConsultCenter: (tab: 'admin' | 'customer') => void;
  onSwitchToWeb: () => void;
}> = ({ activeNav, onGoHome, onOpenSurveyModal, onOpenConsultCenter, onSwitchToWeb }) => {
  const isHome = activeNav === 'home';

  return (
    <header className="sticky top-0 z-30 h-14 bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-3 flex items-center justify-between gap-2">
      {/* Left: Back button on sub-screens OR brand on home */}
      <div className="flex items-center gap-1.5 min-w-0">
        {!isHome ? (
          <>
            <button
              onClick={onGoHome}
              className="min-h-[44px] min-w-[40px] -ml-1.5 flex items-center justify-center rounded-xl text-slate-700 hover:bg-slate-100 active:scale-95 transition-all cursor-pointer shrink-0"
              aria-label="홈으로 돌아가기"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <h1 className="text-sm font-bold text-slate-900 truncate">
              {SCREEN_TITLES[activeNav]}
            </h1>
          </>
        ) : (
          <div className="flex items-center gap-1.5 min-w-0">
            <img
              src="/assets/aistudio/JS_________1m_5a308899.png"
              alt="JS WINDOW"
              className="h-8 w-8 rounded-lg object-contain shrink-0"
              referrerPolicy="no-referrer"
            />
            <span className="text-sm font-extrabold tracking-tight text-slate-900 whitespace-nowrap truncate">
              JS WINDOW
            </span>
          </div>
        )}
      </div>

      {/* Right: Admin + Direct CTA */}
      <div className="flex items-center gap-1.5 shrink-0">

        <button
          type="button"
          onClick={() => onOpenConsultCenter('admin')}
          className="min-h-[36px] min-w-[36px] px-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition-colors cursor-pointer flex items-center justify-center shrink-0"
          title="상담신청 조회 및 관리자 화면"
          aria-label="상담신청 조회 및 관리자 화면"
        >
          <Lock className="w-3.5 h-3.5 text-[#004b97]" />
        </button>

        <button
          onClick={onOpenSurveyModal}
          className="min-h-[36px] px-2.5 bg-[#004b97] hover:bg-[#003d7c] text-white text-[11px] font-bold rounded-xl transition-all active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1 shadow-xs"
        >
          <CalendarCheck className="w-3.5 h-3.5" />
          <span>실측예약</span>
        </button>
      </div>
    </header>
  );
};

export const AppDesktopSidebar: React.FC<AppShellNavProps> = ({
  activeNav,
  setActiveNav,
  setActiveSubMenu,
  setEstimateMode,
  onOpenSurveyModal,
  onOpenConsultCenter
}) => {
  const navItems: {
    id: MainNavId;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'home', label: '홈', icon: Home },
    { id: 'process', label: '직영 제작공정', icon: Factory },
    { id: 'portfolio', label: '시공사례', icon: Images },
    { id: 'estimate', label: '견적 · 셀프계산기', icon: Calculator },
    { id: 'about', label: '회사소개 · 인증서', icon: Building2 },
    { id: 'cs', label: '고객지원 · FAQ', icon: HeadphonesIcon }
  ];

  const handleSelect = (id: MainNavId) => {
    setActiveNav(id);
    if (id === 'estimate') setEstimateMode('calc');
    if (id === 'about') setActiveSubMenu('about-greeting');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 lg:left-0 bg-white border-r border-slate-200 z-40">
      {/* Brand Area */}
      <button
        onClick={() => handleSelect('home')}
        className="h-14 px-5 border-b border-slate-200/80 flex items-center gap-2.5 text-left hover:bg-slate-50/60 transition-colors cursor-pointer shrink-0"
      >
        <img
          src="/assets/aistudio/JS_________1m_5a308899.png"
          alt="JS WINDOW"
          className="h-9 w-9 rounded-lg object-contain shrink-0"
          referrerPolicy="no-referrer"
        />
        <span className="text-base font-extrabold tracking-tight text-slate-900 whitespace-nowrap">
          JS WINDOW
        </span>
      </button>

      {/* Main Navigation Rail */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto" aria-label="앱 주요 메뉴">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeNav === item.id;
          if (item.id === 'portfolio') {
            return (
              <a
                key={item.id}
                href={COMPANY_INFO.blogUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[44px] px-3.5 rounded-xl flex items-center gap-3 text-sm text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 font-medium transition-colors cursor-pointer"
              >
                <Icon className="w-5 h-5 shrink-0 text-slate-400" />
                <span className="truncate">{item.label}</span>
              </a>
            );
          }
          return (
            <button
              key={item.id}
              onClick={() => handleSelect(item.id)}
              className={`w-full min-h-[44px] px-3.5 rounded-xl flex items-center gap-3 text-sm transition-colors cursor-pointer ${
                isActive
                  ? 'bg-blue-50 text-[#004b97] font-bold'
                  : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 font-medium'
              }`}
            >
              <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-[#004b97]' : 'text-slate-400'}`} />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}

        <div className="pt-3 mt-3 border-t border-slate-100 space-y-1">
          <button
            type="button"
            onClick={() => onOpenConsultCenter('customer')}
            className="w-full min-h-[42px] px-3.5 rounded-xl flex items-center gap-3 text-sm text-slate-700 hover:bg-slate-100/80 font-semibold transition-colors cursor-pointer"
          >
            <ClipboardList className="w-5 h-5 shrink-0 text-[#004b97]" />
            <span className="truncate">내 상담신청 조회</span>
          </button>
          <button
            type="button"
            onClick={() => onOpenConsultCenter('admin')}
            className="w-full min-h-[42px] px-3.5 rounded-xl flex items-center gap-3 text-sm text-slate-700 hover:bg-slate-100/80 font-semibold transition-colors cursor-pointer"
          >
            <Lock className="w-5 h-5 shrink-0 text-slate-500" />
            <span className="truncate">상담 관리자 화면</span>
          </button>
        </div>
      </nav>

      {/* Pinned Bottom Quick Contact Card */}
      <div className="p-3.5 border-t border-slate-200/80 space-y-2.5 bg-slate-50/70">
        <div className="px-2">
          <div className="text-[11px] font-medium text-slate-500">화성 본사 직영 상담센터</div>
          <a
            href={`tel:${COMPANY_INFO.mobilePhone.replace(/-/g, '')}`}
            className="text-base font-extrabold text-slate-900 hover:text-[#004b97] transition-colors block mt-0.5 tabular-nums"
          >
            {COMPANY_INFO.mobilePhone}
          </a>
          <div className="text-[11px] text-slate-500 mt-0.5 tabular-nums">
            실측직통 {COMPANY_INFO.mobilePhone}
          </div>
        </div>
        <button
          onClick={onOpenSurveyModal}
          className="w-full min-h-[44px] px-4 bg-[#004b97] hover:bg-[#003d7c] text-white text-xs font-bold rounded-xl transition-all active:scale-[0.98] cursor-pointer flex items-center justify-center gap-1.5 shadow-sm"
        >
          <CalendarCheck className="w-4 h-4" />
          <span>무료 방문실측 예약</span>
        </button>
      </div>
    </aside>
  );
};

export const AppBottomTabBar: React.FC<{
  activeNav: MainNavId;
  setActiveNav: (nav: MainNavId) => void;
  setEstimateMode: (mode: 'board' | 'calc') => void;
  moreSheetOpen: boolean;
  setMoreSheetOpen: (open: boolean) => void;
}> = ({ activeNav, setActiveNav, setEstimateMode, moreSheetOpen, setMoreSheetOpen }) => {
  const tabs: {
    id: MainNavId | 'more';
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'home', label: '홈', icon: Home },
    { id: 'portfolio', label: '시공사례', icon: Images },
    { id: 'estimate', label: '견적', icon: Calculator },
    { id: 'more', label: '전체', icon: Menu }
  ];

  const isMoreActive =
    moreSheetOpen ||
    activeNav === 'process' ||
    activeNav === 'about' ||
    activeNav === 'cs';

  return (
    <nav
      aria-label="하단 탭 내비게이션"
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-4 items-center h-16">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = tab.id === 'more' ? isMoreActive : activeNav === tab.id && !moreSheetOpen;
          if (tab.id === 'portfolio') {
            return (
              <a
                key={tab.id}
                href={COMPANY_INFO.blogUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMoreSheetOpen(false)}
                className="min-h-[48px] flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer active:scale-95 text-slate-400 hover:text-slate-600"
              >
                <Icon className="w-[22px] h-[22px]" />
                <span className="text-[11px] leading-none tracking-tight font-medium">
                  {tab.label}
                </span>
              </a>
            );
          }
          return (
            <button
              key={tab.id}
              onClick={() => {
                if (tab.id === 'more') {
                  setMoreSheetOpen(!moreSheetOpen);
                } else {
                  setMoreSheetOpen(false);
                  setActiveNav(tab.id);
                  if (tab.id === 'estimate') setEstimateMode('calc');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              className={`min-h-[48px] flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer active:scale-95 ${
                isActive ? 'text-[#004b97]' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <Icon className="w-[22px] h-[22px]" />
              <span className={`text-[11px] leading-none tracking-tight ${isActive ? 'font-bold' : 'font-medium'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export const AppMoreBottomSheet: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  setActiveNav: (nav: MainNavId) => void;
  setActiveSubMenu: (sub: SubMenuId) => void;
  setEstimateMode: (mode: 'board' | 'calc') => void;
  onOpenSurveyModal: () => void;
  onOpenConsultCenter: (tab: 'admin' | 'customer') => void;
}> = ({
  isOpen,
  onClose,
  setActiveNav,
  setActiveSubMenu,
  setEstimateMode,
  onOpenSurveyModal,
  onOpenConsultCenter
}) => {
  if (!isOpen) return null;

  const go = (nav: MainNavId, sub?: SubMenuId, estMode?: 'board' | 'calc') => {
    setActiveNav(nav);
    if (sub) setActiveSubMenu(sub);
    if (estMode) setEstimateMode(estMode);
    onClose();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const menuRows = [
    {
      title: '내 상담신청 조회',
      subtitle: '접수번호 · 성함/연락처로 진행 현황 및 답변 확인',
      icon: ClipboardList,
      action: () => onOpenConsultCenter('customer')
    },
    {
      title: '상담신청 관리자 화면',
      subtitle: '전체 상담 내역 조회 · 상태 변경 · 고객 답변 관리',
      icon: Lock,
      action: () => onOpenConsultCenter('admin')
    },
    {
      title: '창호 제작과정 (7단계)',
      subtitle: 'CNC 4축 절단 · 4포인트 열융착',
      icon: Factory,
      action: () => go('process', 'process-window')
    },
    {
      title: '복층유리 가공과정 (6단계)',
      subtitle: 'TPS 단열간봉 · 아르곤 90% 충진',
      icon: Layers,
      action: () => go('process', 'process-glass')
    },
    {
      title: '온라인 견적문의 게시판',
      subtitle: '도면 · 평형별 30분 내 빠른 답변',
      icon: FileText,
      action: () => go('estimate', 'est-board', 'board')
    },
    {
      title: '품질인증서 & 공인성적서',
      subtitle: 'LX글라스 공식인증 · KS · ISO 9001',
      icon: Award,
      action: () => go('about', 'about-cert')
    },
    {
      title: '회사소개 & 화성 직영공장',
      subtitle: '대표이사 인사말 · 쇼룸 오시는 길',
      icon: Building2,
      action: () => go('about', 'about-greeting')
    },
    {
      title: '고객지원 & 자주 묻는 질문',
      subtitle: '10년 무상 A/S · 시공 안내 FAQ',
      icon: HeadphonesIcon,
      action: () => go('cs', 'cs-faq')
    }
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[430px] bg-white rounded-t-3xl max-h-[85vh] flex flex-col shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drag Handle */}
        <div className="pt-3 pb-2 flex items-center justify-center relative border-b border-slate-100">
          <div className="w-10 h-1.5 bg-slate-300 rounded-full" />
          <button
            onClick={onClose}
            className="absolute right-3 top-2 min-h-[44px] min-w-[44px] flex items-center justify-center text-slate-400 hover:text-slate-700"
            aria-label="전체 메뉴 닫기"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-5 pt-3 pb-2">
          <h2 className="text-base font-extrabold text-slate-900">전체 메뉴</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            LX글라스 공식 인증 창호·유리 직영 가공 JS WINDOW
          </p>
        </div>

        {/* Interactive Tap Rows */}
        <div className="flex-1 overflow-y-auto px-3 py-1 divide-y divide-slate-100">
          {menuRows.map((row) => {
            const Icon = row.icon;
            return (
              <button
                key={row.title}
                onClick={row.action}
                className="w-full min-h-[58px] px-2 py-2.5 flex items-center gap-3.5 text-left hover:bg-slate-50 active:bg-slate-100 rounded-xl transition-colors cursor-pointer"
              >
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-[#004b97] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold text-slate-900 truncate">{row.title}</div>
                  <div className="text-xs text-slate-500 truncate mt-0.5">{row.subtitle}</div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
              </button>
            );
          })}
        </div>

        {/* Pinned Bottom Actions */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 grid grid-cols-2 gap-2.5 pb-[calc(1rem+env(safe-area-inset-bottom))]">
          <a
            href={`tel:${COMPANY_INFO.mainPhone}`}
            className="h-12 rounded-xl bg-white border border-slate-200 text-slate-900 font-bold text-xs flex items-center justify-center gap-1.5 active:scale-[0.98] transition-transform"
          >
            <Phone className="w-4 h-4 text-[#004b97]" />
            <span>전화 상담 연결</span>
          </a>
          <button
            onClick={() => {
              onClose();
              onOpenSurveyModal();
            }}
            className="h-12 rounded-xl bg-[#004b97] text-white font-bold text-xs flex items-center justify-center gap-1.5 active:scale-[0.98] transition-transform cursor-pointer"
          >
            <CalendarCheck className="w-4 h-4" />
            <span>무료 방문실측 예약</span>
          </button>
        </div>
      </div>
    </div>
  );
};
