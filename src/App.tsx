import React, { useState, useEffect } from 'react';
import { MainNavId, SubMenuId } from './types';
import { HomepageView } from './components/HomepageView';
import {
  AppTopBar,
  AppBottomTabBar,
  AppMoreBottomSheet
} from './components/AppShellNav';
import { AppHomeFeed } from './components/AppHomeFeed';
import { FabricationProcessSection } from './components/FabricationProcessSection';
import { GallerySection } from './components/GallerySection';
import { OnlineEstimateBoard } from './components/OnlineEstimateBoard';
import { QuoteCalculator } from './components/QuoteCalculator';
import { AboutSection } from './components/AboutSection';
import { CustomerSupportSection } from './components/CustomerSupportSection';
import { FreeSurveyModal } from './components/FreeSurveyModal';
import { ConsultationCenterModal } from './components/ConsultationCenterModal';
import { COMPANY_INFO } from './data/mockData';

function isDevPreview(): boolean {
  if (import.meta.env.DEV) return true;
  if (typeof window !== 'undefined') {
    const host = window.location.hostname;
    if (host.startsWith('ais-dev-') || host === 'localhost' || host === '127.0.0.1') {
      return true;
    }
  }
  return false;
}

export default function App() {
  const [viewMode, setViewMode] = useState<'web' | 'app'>(() => {
    if (isDevPreview()) return 'app';
    return typeof window !== 'undefined' && window.innerWidth >= 768 ? 'web' : 'app';
  });

  useEffect(() => {
    if (isDevPreview()) {
      setViewMode('app');
      return;
    }
    const mediaQuery = window.matchMedia('(min-width: 768px)');
    const syncViewMode = (e: MediaQueryList | MediaQueryListEvent) => {
      setViewMode(e.matches ? 'web' : 'app');
      setMoreSheetOpen(false);
    };

    syncViewMode(mediaQuery);
    mediaQuery.addEventListener('change', syncViewMode);
    return () => mediaQuery.removeEventListener('change', syncViewMode);
  }, []);
  const [activeNav, setActiveNav] = useState<MainNavId>('home');
  const [activeSubMenu, setActiveSubMenu] = useState<SubMenuId>('about-greeting');
  const [surveyModalOpen, setSurveyModalOpen] = useState(false);
  const [surveyInitialNotes, setSurveyInitialNotes] = useState('');
  const [moreSheetOpen, setMoreSheetOpen] = useState(false);
  const [quotePyeong, setQuotePyeong] = useState(32);
  const [quoteCategory, setQuoteCategory] = useState('apartment');
  const [estimateMode, setEstimateMode] = useState<'board' | 'calc'>('calc');
  const [consultCenterOpen, setConsultCenterOpen] = useState(false);
  const [consultCenterTab, setConsultCenterTab] = useState<'admin' | 'customer'>('admin');
  const [consultCenterReceipt, setConsultCenterReceipt] = useState('');

  const handleOpenSurvey = (initialNotes?: string) => {
    setSurveyInitialNotes(initialNotes || '');
    setSurveyModalOpen(true);
  };

  const handleOpenConsultCenter = (tab: 'admin' | 'customer' = 'admin', receiptCode = '') => {
    setConsultCenterTab(tab);
    setConsultCenterReceipt(receiptCode);
    setConsultCenterOpen(true);
    setMoreSheetOpen(false);
  };

  const handleSwitchToApp = (targetScreen: MainNavId = 'home') => {
    setActiveNav(targetScreen === 'products' ? 'home' : targetScreen);
    setViewMode('app');
    setMoreSheetOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSwitchToWeb = () => {
    setViewMode('web');
    setMoreSheetOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectQuoteWithPyeong = (pyeong: number, category: string) => {
    setQuotePyeong(pyeong);
    setQuoteCategory(category);
    setActiveNav('estimate');
    setEstimateMode('calc');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoHome = () => {
    setActiveNav('home');
    setMoreSheetOpen(false);
    if (!isDevPreview() && typeof window !== 'undefined' && window.innerWidth >= 768) {
      setViewMode('web');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {viewMode === 'web' ? (
        <HomepageView
          onSwitchToApp={handleSwitchToApp}
          onOpenSurveyModal={handleOpenSurvey}
          onOpenConsultCenter={handleOpenConsultCenter}
        />
      ) : (
        <div className="min-h-screen bg-[#8a2320] font-sans text-slate-900 selection:bg-red-100 selection:text-[#aa2d29] flex justify-center">
          {/* Smartphone-Width App Shell Viewport (max 430px centered) */}
          <div className="w-full max-w-[430px] min-h-screen bg-[#aa2d29] flex flex-col relative shadow-2xl border-x border-white/15 overflow-x-clip">
            {/* Compact Sticky Top App Bar */}
            <AppTopBar
              activeNav={activeNav}
              onGoHome={handleGoHome}
              onOpenSurveyModal={() => handleOpenSurvey()}
              onOpenConsultCenter={handleOpenConsultCenter}
              onSwitchToWeb={handleSwitchToWeb}
            />

            {/* Active App Screen Content */}
            <main className="flex-1 pb-24">
              {activeNav === 'home' && (
                <AppHomeFeed
                  setActiveNav={setActiveNav}
                  setActiveSubMenu={setActiveSubMenu}
                  setEstimateMode={setEstimateMode}
                  onSelectQuoteWithPyeong={handleSelectQuoteWithPyeong}
                  onOpenSurveyModal={() => handleOpenSurvey()}
                />
              )}

              {activeNav === 'about' && (
                <AboutSection
                  initialSubTab={activeSubMenu}
                  setActiveNav={setActiveNav}
                  setActiveSubMenu={setActiveSubMenu}
                  onOpenSurveyModal={() => handleOpenSurvey()}
                />
              )}

              {activeNav === 'process' && (
                <FabricationProcessSection
                  initialType={activeSubMenu === 'process-glass' ? 'glass' : 'window'}
                  setActiveNav={setActiveNav}
                  onOpenSurveyModal={() => handleOpenSurvey()}
                />
              )}

              {activeNav === 'portfolio' && (
                <GallerySection
                  onSelectQuoteWithPyeong={handleSelectQuoteWithPyeong}
                  onOpenSurveyModal={() => handleOpenSurvey()}
                  setActiveTab={(tab: any) => {
                    if (tab === 'quote') {
                      setActiveNav('estimate');
                      setEstimateMode('calc');
                    } else {
                      setActiveNav(tab);
                    }
                  }}
                />
              )}

              {activeNav === 'estimate' && (
                <div>
                  {/* App Segmented Toggle: Calculator vs Board */}
                  <div className="px-4 pt-4">
                    <div className="flex w-full p-1 bg-black/20 rounded-2xl">
                      <button
                        onClick={() => setEstimateMode('calc')}
                        className={`flex-1 min-h-[42px] px-3 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                          estimateMode === 'calc'
                            ? 'bg-white text-[#aa2d29] shadow-xs'
                            : 'text-white/85 hover:text-white'
                        }`}
                      >
                        1초 셀프 견적기
                      </button>
                      <button
                        onClick={() => setEstimateMode('board')}
                        className={`flex-1 min-h-[42px] px-3 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                          estimateMode === 'board'
                            ? 'bg-white text-[#aa2d29] shadow-xs'
                            : 'text-white/85 hover:text-white'
                        }`}
                      >
                        온라인 견적문의
                      </button>
                    </div>
                  </div>

                  {estimateMode === 'board' ? (
                    <OnlineEstimateBoard
                      onOpenSurveyModal={() => handleOpenSurvey()}
                      onOpenConsultCenter={handleOpenConsultCenter}
                      setActiveNav={setActiveNav}
                    />
                  ) : (
                    <QuoteCalculator
                      initialPyeong={quotePyeong}
                      initialCategory={quoteCategory}
                      onSuccessSubmit={() => {}}
                      onOpenConsultCenter={handleOpenConsultCenter}
                    />
                  )}
                </div>
              )}

              {activeNav === 'cs' && (
                <CustomerSupportSection
                  onOpenSurveyModal={() => handleOpenSurvey()}
                />
              )}
            </main>

            {/* Quiet Compact Mobile App Footer */}
            <footer className="border-t border-slate-200/80 bg-white px-4 py-5 mb-16">
              <div className="space-y-3 text-[11px] text-slate-500">
                <div className="space-y-1">
                  <div className="text-xs font-bold text-slate-800">
                    {COMPANY_INFO.name}
                  </div>
                  <div className="leading-relaxed tabular-nums">
                    대표이사 {COMPANY_INFO.ceo} · 사업자등록번호 {COMPANY_INFO.regNumber}
                  </div>
                  <div className="leading-relaxed tabular-nums">
                    F. {COMPANY_INFO.fax} · E. {COMPANY_INFO.email}
                  </div>
                  <div className="leading-relaxed">사무실: {COMPANY_INFO.officeAddress}</div>
                  <div className="leading-relaxed">본사 공장: {COMPANY_INFO.factoryAddress}</div>
                </div>
                <div className="pt-2.5 border-t border-slate-100 flex flex-wrap items-center gap-x-4 gap-y-1.5 tabular-nums">
                  <a
                    href={`tel:${COMPANY_INFO.mainPhone}`}
                    className="font-bold text-slate-800 hover:text-[#004b97] transition-colors"
                  >
                    대표 {COMPANY_INFO.mainPhone}
                  </a>
                  <a
                    href={`tel:${COMPANY_INFO.mobilePhone}`}
                    className="font-bold text-[#004b97] hover:underline"
                  >
                    실측직통 {COMPANY_INFO.mobilePhone}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleOpenConsultCenter('admin')}
                    className="font-bold text-slate-600 hover:text-[#004b97] transition-colors cursor-pointer"
                  >
                    관리자 화면
                  </button>
                </div>
              </div>
            </footer>

            {/* Fixed 4-Tab Smartphone Bottom Navigation Bar */}
            <AppBottomTabBar
              activeNav={activeNav}
              setActiveNav={setActiveNav}
              setEstimateMode={setEstimateMode}
              moreSheetOpen={moreSheetOpen}
              setMoreSheetOpen={setMoreSheetOpen}
            />

            {/* Native Bottom Sheet for "전체" More Menu */}
            <AppMoreBottomSheet
              isOpen={moreSheetOpen}
              onClose={() => setMoreSheetOpen(false)}
              setActiveNav={setActiveNav}
              setActiveSubMenu={setActiveSubMenu}
              setEstimateMode={setEstimateMode}
              onOpenSurveyModal={() => handleOpenSurvey()}
              onOpenConsultCenter={handleOpenConsultCenter}
            />
          </div>
        </div>
      )}

      {/* Native Slide-Up Sheet / Modal for Free On-Site Measurement */}
      <FreeSurveyModal
        isOpen={surveyModalOpen}
        onClose={() => setSurveyModalOpen(false)}
        initialNotes={surveyInitialNotes}
        onOpenConsultCenter={handleOpenConsultCenter}
      />

      {/* Consultation Lookup & Homepage Admin Console Modal */}
      <ConsultationCenterModal
        isOpen={consultCenterOpen}
        onClose={() => setConsultCenterOpen(false)}
        initialTab={consultCenterTab}
        initialReceiptCode={consultCenterReceipt}
      />
    </>
  );
}
