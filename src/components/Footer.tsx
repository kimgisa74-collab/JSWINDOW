import React from 'react';
import { MainNavId, SubMenuId } from '../types';
import { COMPANY_INFO } from '../data/mockData';
import { Phone, MapPin, Mail, Clock, ShieldCheck, Factory, Award } from 'lucide-react';

interface FooterProps {
  setActiveNav: (nav: MainNavId) => void;
  setActiveSubMenu?: (sub: SubMenuId) => void;
  onOpenSurveyModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  setActiveNav,
  setActiveSubMenu,
  onOpenSurveyModal
}) => {
  const handleNav = (nav: MainNavId, sub?: SubMenuId) => {
    setActiveNav(nav);
    if (sub && setActiveSubMenu) {
      setActiveSubMenu(sub);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#07162b] text-slate-400 text-xs border-t border-slate-800">
      {/* Top Banner strip */}
      <div className="bg-[#0b213f] py-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Award className="w-5 h-5 text-amber-400 shrink-0" />
            <span className="text-white text-xs sm:text-sm font-bold">
              LX글라스 공식 인증 창호 및 복층유리 직영 제작 대리점
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs font-semibold text-slate-300">
            <span>화성 본사 직영공장</span>
            <span>·</span>
            <span>1,500평 자동화 라인</span>
            <span>·</span>
            <span className="text-amber-400">10년 무상 품질보증</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          {/* Col 1: Brand & Factory Details (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/assets/aistudio/JS_________1m_5a308899.png"
                alt="JS WINDOW Logo"
                className="h-10 w-10 object-contain bg-white/95 p-0.5 rounded-lg"
              />
              <div>
                <span className="text-lg font-black text-white tracking-tight block">
                  {COMPANY_INFO.brandTitle}
                </span>
                <span className="text-[10px] text-sky-400 font-semibold uppercase tracking-wider block">
                  LX글라스 공식인증 창호·유리 제작 전문 기업
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              화성 1,500평 자동화 직영 공장에서 원자재 절단부터 복층유리까지 자체 생산하여 중간 마진을 없애고, 본사 직영 시공팀이 하루 만에 완벽한 시공과 10년 무상 A/S를 책임집니다.
            </p>

            <div className="flex items-center gap-2 pt-1 text-slate-300">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span className="text-[11px] font-medium">
                에너지소비효율 1등급 / KS F 3117 / KS L 2003 인증
              </span>
            </div>
          </div>

          {/* Col 2: Quick Links (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              주요 바로가기
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => handleNav('about', 'about-greeting')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  회사소개 (대표이사 인사말)
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('process', 'process-window')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  창호 제작과정 (7단계 공정)
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('process', 'process-glass')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  복층유리 가공과정 (TPS 라인)
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('products')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  LX 정품 창호 제품소개
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('about', 'about-cert')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  품질인증서 & 공인성적서
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('portfolio')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  시공사례 & 포트폴리오
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('estimate', 'est-board')}
                  className="hover:text-white transition-colors cursor-pointer text-sky-400 font-semibold"
                >
                  온라인 견적문의 게시판
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Customer Center (4 cols) */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              고객지원 & 방문실측 상담
            </h4>
            <div className="space-y-2">
              <a
                href={`tel:${COMPANY_INFO.mainPhone}`}
                className="text-2xl font-black text-sky-400 hover:text-sky-300 transition-colors block"
              >
                {COMPANY_INFO.mainPhone}
              </a>
              <p className="text-xs text-slate-400">
                실측직통: <strong className="text-white">{COMPANY_INFO.mobilePhone}</strong> (24시간 접수 가능)
              </p>
              <p className="text-[11px] text-slate-400">
                팩스: {COMPANY_INFO.fax} | 이메일: {COMPANY_INFO.email}
              </p>
              <p className="text-[11px] text-slate-500">
                운영시간: 평일 08:30 ~ 18:30 / 토요일 09:00 ~ 16:00
              </p>
            </div>

            <div className="pt-2">
              <button
                onClick={onOpenSurveyModal}
                className="w-full py-2.5 px-4 bg-[#004b97] hover:bg-[#003d7c] text-white font-bold text-xs rounded-lg transition-colors cursor-pointer text-center"
              >
                무료 방문실측 예약 접수
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Legal Info */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-[11px] text-slate-500">
          <div className="space-y-1">
            <p>
              {COMPANY_INFO.legalName} | 대표이사: {COMPANY_INFO.ceo} | 사업자등록번호: {COMPANY_INFO.regNumber}
            </p>
            <p>
              사무실: {COMPANY_INFO.officeAddress} | 본사 공장: {COMPANY_INFO.factoryAddress}
            </p>
          </div>
          <div className="text-left md:text-right shrink-0">
            <p>© {new Date().getFullYear()} JS WINDOW. All rights reserved.</p>
            <p className="text-[10px] text-slate-600 mt-0.5">
              LX글라스 창호·유리 공식 인증 제작 대리점
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
