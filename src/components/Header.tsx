import React, { useState } from 'react';
import { MainNavId, SubMenuId } from '../types';
import { Phone, Menu, X, ArrowUpRight, ChevronDown, ShieldCheck, Factory, Award, Calculator, Clock } from 'lucide-react';
import { COMPANY_INFO } from '../data/mockData';

interface HeaderProps {
  activeNav: MainNavId;
  setActiveNav: (nav: MainNavId) => void;
  activeSubMenu?: SubMenuId;
  setActiveSubMenu?: (sub: SubMenuId) => void;
  onOpenSurveyModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeNav,
  setActiveNav,
  activeSubMenu,
  setActiveSubMenu,
  onOpenSurveyModal
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<MainNavId | null>(null);

  interface NavItem {
    id: MainNavId;
    label: string;
    subItems?: { id: SubMenuId; label: string }[];
  }

  const navItems: NavItem[] = [
    {
      id: 'about',
      label: '회사소개',
      subItems: [
        { id: 'about-greeting', label: '인사말' },
        { id: 'about-window-process', label: '창호제작과정' },
        { id: 'about-glass-process', label: '유리제작과정' },
        { id: 'about-cert', label: '품질인증서' },
        { id: 'about-location', label: '오시는길' }
      ]
    },
    {
      id: 'products',
      label: '제품소개',
      subItems: [
        { id: 'prod-balcony', label: 'LX 발코니창' },
        { id: 'prod-interior', label: 'LX 내창/방창' },
        { id: 'prod-system', label: '시스템창호' },
        { id: 'prod-door', label: '터닝도어/단열도어' },
        { id: 'prod-glass', label: '고성능 로이복층유리' }
      ]
    },
    {
      id: 'process',
      label: '제작공정',
      subItems: [
        { id: 'process-window', label: '창호 제작시스템' },
        { id: 'process-glass', label: '복층유리 가공시스템' }
      ]
    },
    {
      id: 'portfolio',
      label: '시공사례',
      subItems: [
        { id: 'port-all', label: '전체 시공사례' },
        { id: 'port-apt', label: '아파트 시공사례' },
        { id: 'port-house', label: '주택·빌라 시공' }
      ]
    },
    {
      id: 'estimate',
      label: '견적문의',
      subItems: [
        { id: 'est-board', label: '온라인 견적게시판' },
        { id: 'est-calc', label: '실시간 셀프견적' },
        { id: 'est-form', label: '무료방문실측 신청' }
      ]
    }
  ];

  const handleNavClick = (navId: MainNavId, subId?: SubMenuId) => {
    setActiveNav(navId);
    if (subId && setActiveSubMenu) {
      setActiveSubMenu(subId);
    }
    setMobileMenuOpen(false);
    setHoveredNav(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Top Utility Bar (hgwindow style) */}
      <div className="bg-[#0c2340] text-slate-300 text-xs py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3 text-[11px] sm:text-xs">
            <span className="flex items-center gap-1.5 text-sky-400 font-bold">
              <Award className="w-3.5 h-3.5 text-amber-400" />
              LX글라스 공식 인증 창호·유리 제작 공식 대리점
            </span>
            <span className="hidden md:inline text-slate-500">·</span>
            <span className="hidden md:inline text-slate-300">
              화성 직영공장 직영 가공
            </span>
          </div>

          <div className="flex items-center gap-4 text-[11px] sm:text-xs">
            <a
              href={`tel:${COMPANY_INFO.mainPhone}`}
              className="flex items-center gap-1 text-slate-200 hover:text-white font-semibold transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-sky-400" />
              <span>TEL {COMPANY_INFO.mainPhone}</span>
            </a>
            <span className="hidden sm:inline text-slate-600">|</span>
            <span className="hidden sm:inline text-slate-400">
              FAX {COMPANY_INFO.fax}
            </span>
            <span className="text-slate-600">|</span>
            <a
              href={`tel:${COMPANY_INFO.mobilePhone}`}
              className="text-amber-400 font-bold hover:text-amber-300 transition-colors flex items-center gap-1"
            >
              <Clock className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">실측직통:</span> {COMPANY_INFO.mobilePhone}
            </a>
          </div>
        </div>
      </div>

      {/* Main GNB Navigation Header */}
      <header
        className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-xs"
        onMouseLeave={() => setHoveredNav(null)}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-8 px-4 sm:px-6 lg:px-8 h-20">
          {/* Zone 1: Official JS WINDOW Logo + LX글라스 Certification Badge */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 text-left shrink-0 group focus:outline-none cursor-pointer"
          >
            <img
              src="/assets/aistudio/JS_________1m_5a308899.png"
              alt="JS WINDOW Logo"
              className="h-12 w-12 rounded-xl object-contain transition-transform group-hover:scale-105"
            />
            <div className="hidden sm:block">
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-black tracking-tight text-slate-900 leading-none">
                  JS WINDOW
                </span>
                <span className="text-[10px] bg-[#004b97] text-white font-bold px-1.5 py-0.5 rounded shadow-xs">
                  LX글라스 공식인증
                </span>
              </div>
              <span className="text-[10px] tracking-wider uppercase font-semibold text-slate-500 block mt-1">
                주식회사 제이에스 윈도우 · 창호 & 복층유리 직영가공
              </span>
            </div>
          </button>

          {/* Zone 2: GNB Links with Dropdown Menu on hover */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm font-semibold text-slate-700 h-full">
            {navItems.map((item) => {
              const isActive = activeNav === item.id;
              const isHovered = hoveredNav === item.id;
              return (
                <div
                  key={item.id}
                  className="relative h-full flex items-center"
                  onMouseEnter={() => setHoveredNav(item.id)}
                >
                  <button
                    onClick={() => handleNavClick(item.id)}
                    className={`py-2 px-1 flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 hover:text-[#004b97] cursor-pointer ${
                      isActive ? 'text-[#004b97] font-bold' : 'text-slate-700'
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.subItems && (
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 text-slate-400 ${
                          isHovered ? 'rotate-180 text-[#004b97]' : ''
                        }`}
                      />
                    )}
                  </button>

                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-1 bg-[#004b97] rounded-t-full" />
                  )}

                  {/* Dropdown Menu Panel */}
                  {isHovered && item.subItems && (
                    <div className="absolute top-full left-1/2 -translate-x-1/2 w-48 bg-white border border-slate-200 rounded-b-xl shadow-xl py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                      {item.subItems.map((sub) => (
                        <button
                          key={sub.id}
                          onClick={() => handleNavClick(item.id, sub.id)}
                          className="w-full text-left px-4 py-2 text-xs font-medium text-slate-700 hover:text-[#004b97] hover:bg-slate-50 transition-colors flex items-center justify-between cursor-pointer"
                        >
                          <span>{sub.label}</span>
                          <span className="text-slate-300">›</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action CTA & Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => handleNavClick('estimate', 'est-board')}
              className="hidden sm:flex items-center gap-1 px-3.5 py-2 text-xs font-semibold text-[#004b97] bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors cursor-pointer"
            >
              <span>온라인 견적게시판</span>
            </button>

            <button
              onClick={onOpenSurveyModal}
              className="px-4 py-2.5 text-xs sm:text-sm font-bold text-white bg-[#004b97] hover:bg-[#003d7c] rounded-lg shadow-sm transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer active:scale-98"
            >
              <span>무료 방문실측</span>
              <ArrowUpRight className="w-4 h-4 text-sky-300" />
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="메뉴 열기"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-down Navigation Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 shadow-xl max-h-[80vh] overflow-y-auto">
            <div className="space-y-3">
              <button
                onClick={() => handleNavClick('home')}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-bold ${
                  activeNav === 'home' ? 'bg-blue-50 text-[#004b97]' : 'text-slate-800'
                }`}
              >
                홈으로
              </button>

              {navItems.map((item) => (
                <div key={item.id} className="border-t border-slate-100 pt-2">
                  <button
                    onClick={() => handleNavClick(item.id)}
                    className="w-full flex items-center justify-between px-3 py-2 text-sm font-bold text-slate-900"
                  >
                    <span>{item.label}</span>
                    <span className="text-xs text-slate-400">전체보기 ›</span>
                  </button>

                  {item.subItems && (
                    <div className="pl-5 pr-2 py-1 space-y-1">
                      {item.subItems.map((sub) => (
                        <button
                          key={sub.id}
                          onClick={() => handleNavClick(item.id, sub.id)}
                          className="w-full text-left py-1.5 text-xs text-slate-600 hover:text-[#004b97] flex items-center justify-between"
                        >
                          <span>{sub.label}</span>
                          <span className="text-slate-300">›</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-5 pt-4 border-t border-slate-200 grid grid-cols-2 gap-2">
              <a
                href={`tel:${COMPANY_INFO.mainPhone}`}
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 bg-slate-100 text-slate-800 rounded-lg text-xs font-semibold"
              >
                <Phone className="w-3.5 h-3.5 text-[#004b97]" />
                대표전화 연결
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSurveyModal();
                }}
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 bg-[#004b97] text-white rounded-lg text-xs font-bold"
              >
                무료실측 신청
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
