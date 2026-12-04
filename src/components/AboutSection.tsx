import React, { useState, useEffect } from 'react';
import { COMPANY_INFO, QUALITY_CERTIFICATES } from '../data/mockData';
import { SubMenuId, MainNavId } from '../types';
import {
  Building2,
  Award,
  Factory,
  MapPin,
  Phone,
  ShieldCheck
} from 'lucide-react';

interface AboutSectionProps {
  initialSubTab?: SubMenuId;
  setActiveNav: (nav: MainNavId) => void;
  setActiveSubMenu?: (sub: SubMenuId) => void;
  onOpenSurveyModal: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  initialSubTab = 'about-greeting',
  onOpenSurveyModal
}) => {
  const [activeTab, setActiveTab] = useState<SubMenuId>(initialSubTab);

  useEffect(() => {
    setActiveTab(initialSubTab);
  }, [initialSubTab]);

  const subTabs = [
    { id: 'about-greeting' as SubMenuId, label: '대표이사 인사말' },
    { id: 'about-cert' as SubMenuId, label: '품질인증서' },
    { id: 'about-location' as SubMenuId, label: '오시는 길' }
  ];

  return (
    <div className="py-4 bg-transparent">
      <div className="w-full px-4 space-y-5">
        {/* Header */}
        <div className="space-y-3">
          <div className="text-left space-y-1">
            <span className="text-[11px] font-bold text-amber-200 tracking-wider uppercase block">
              ABOUT JS WINDOW
            </span>
            <h2 className="text-xl font-extrabold text-white tracking-tight leading-snug">
              LX글라스 공식 인증 창호·유리 제작 전문 기업
            </h2>
            <p className="text-xs text-white/85 leading-relaxed">
              주식회사 제이에스 윈도우는 정직한 정품 자재 사용과 직영 가공 설비로 고객님의 주거 가치를 높입니다.
            </p>
          </div>

          {/* 3-Button Full-Width Sub Navigation Tabs */}
          <div className="grid grid-cols-3 gap-1.5 p-1 bg-black/20 rounded-2xl">
            {subTabs.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-2.5 px-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap min-h-[42px] ${
                    isSelected
                      ? 'bg-white text-[#aa2d29] shadow-sm'
                      : 'text-white/85 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab 1: CEO Greeting (인사말) */}
        {activeTab === 'about-greeting' && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-xs space-y-4">
              <span className="text-[11px] font-bold text-[#004b97] uppercase tracking-wider block">
                CEO GREETING
              </span>
              <h3 className="text-lg font-black text-slate-900 leading-snug">
                "자연과 사람을 잇는 따뜻한 창,<br />
                <span className="text-[#004b97]">JS WINDOW</span>가 원칙과 신뢰로 완성합니다."
              </h3>

              <div className="text-xs text-slate-600 leading-relaxed space-y-3">
                <p>
                  안녕하십니까. 주식회사 제이에스 윈도우 공식 홈페이지를 찾아주신 고객 여러분께 진심으로 감사드립니다.
                </p>
                <p>
                  창호는 단순한 건축 마감재가 아닙니다. 외부의 거센 비바람과 미세먼지, 극한의 추위로부터 우리의 소중한 가족과 보금자리를 지켜주는 가장 핵심적인 건축 구조물입니다.
                </p>
                <p>
                  JS WINDOW는 경기도 화성에 1,300평 규모의 대형 직영 창호 및 복층유리 제조 가공 설비를 직접 구축하고, LX하우시스의 창호와 LX글라스 유리가 만나 중간 유통 마진 없는 합리적인 가격과 무결점 시공으로 최상의 만족도를 약속드립니다.
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[11px] text-slate-400 block font-semibold">{COMPANY_INFO.legalName}</span>
                  <strong className="text-sm text-slate-900 font-bold">대표이사 박 경 원</strong>
                </div>
                <img
                  src="/assets/aistudio/JS_________1m_5a308899.png"
                  alt="JS WINDOW Logo"
                  className="h-10 w-10 rounded-lg object-contain"
                />
              </div>
            </div>

            {/* 3 Core Values List (Single Column Mobile Cards) */}
            <div className="space-y-3">
              <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs flex items-start gap-3.5">
                <div className="p-2.5 bg-blue-50 rounded-xl shrink-0">
                  <Factory className="w-5 h-5 text-[#004b97]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 mb-0.5">화성 직영 제작 공장</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    화성 본사 1,300평 최신형 CNC 자동화 가공 라인으로 무결점 완제품 자체 생산
                  </p>
                </div>
              </div>

              <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs flex items-start gap-3.5">
                <div className="p-2.5 bg-emerald-50 rounded-xl shrink-0">
                  <ShieldCheck className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 mb-0.5">100% LX글라스 정품 인증</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    프로파일, 보강재, 오토락 하드웨어, 복층유리까지 본사 정품 인증 자재만 엄선
                  </p>
                </div>
              </div>

              <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs flex items-start gap-3.5">
                <div className="p-2.5 bg-amber-50 rounded-xl shrink-0">
                  <Award className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 mb-0.5">10년 품질보증제</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    시공 후 공식 10년 품질보증서 발행 및 48시간 이내 직영 A/S 방문 신속 대응
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Quality Certificates (품질인증서) */}
        {activeTab === 'about-cert' && (
          <div className="space-y-5 animate-in fade-in duration-200">
            <div className="text-left">
              <h3 className="text-base font-bold text-white">
                국가공인 KS 및 LX글라스 공식 인증 내역
              </h3>
              <p className="text-xs text-white/80 mt-0.5 leading-relaxed">
                철저한 품질 시험을 거쳐 국가표준 규격과 에너지 1등급 성적서를 획득했습니다.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {QUALITY_CERTIFICATES.slice(0, 2).map((cert) => (
                <div
                  key={cert.id}
                  className="bg-white rounded-2xl p-3 border border-slate-200 shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-[10px] text-slate-400 mb-2 gap-1">
                      <span className="font-mono tabular-nums">{cert.year}</span>
                      <span className="font-mono text-emerald-700 font-bold bg-emerald-50 px-1.5 py-0.5 rounded truncate">
                        {cert.code}
                      </span>
                    </div>

                    <div className="aspect-[3/4] bg-slate-100 rounded-xl overflow-hidden mb-2.5 border border-slate-200">
                      {cert.image ? (
                        <img
                          src={cert.image}
                          alt={cert.title}
                          loading="lazy"
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-slate-300">
                          <Award className="w-8 h-8" />
                        </div>
                      )}
                    </div>

                    <h4 className="text-xs font-bold text-slate-900 leading-snug mb-1 line-clamp-2">{cert.title}</h4>
                    <span className="text-[11px] font-semibold text-[#004b97] block mb-1">{cert.grade}</span>
                    <p className="text-[11px] text-slate-500 leading-relaxed line-clamp-2">{cert.desc}</p>
                  </div>

                  <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400">
                    <span className="truncate">{cert.issuer}</span>
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Location (오시는 길) */}
        {activeTab === 'about-location' && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-3xl p-5 border border-slate-200 space-y-4">
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold text-[#004b97] uppercase tracking-wider block">
                  FACTORY & SHOWROOM LOCATION
                </span>
                <h3 className="text-lg font-black text-slate-900 leading-snug">
                  화성 본사 직영공장 및 프리미엄 쇼룸
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  실제 제작되는 프리미엄 창호와 LX글라스 고단열 복층유리 성능을 직접 여닫아보고 체감할 수 있는 쇼룸을 운영하고 있습니다.
                </p>
              </div>

              <div className="space-y-2.5 text-xs text-slate-700">
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#004b97] shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <strong className="text-slate-900 block">본사 공장</strong>
                    <span className="leading-relaxed block">{COMPANY_INFO.factoryAddress}</span>
                  </div>
                </div>

                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#004b97] shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <strong className="text-slate-900 block">사무실</strong>
                    <span className="leading-relaxed block">{COMPANY_INFO.officeAddress}</span>
                  </div>
                </div>

                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-[#004b97] shrink-0 mt-0.5" />
                  <div className="space-y-0.5 tabular-nums">
                    <strong className="text-slate-900 block">연락처 & 이메일</strong>
                    <span className="block">T. {COMPANY_INFO.mainPhone} · F. {COMPANY_INFO.fax}</span>
                    <span className="block">M. {COMPANY_INFO.mobilePhone}</span>
                    <span className="block text-slate-500">E. {COMPANY_INFO.email}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Map & Reservation Card */}
            <div className="bg-white rounded-3xl p-5 border border-slate-200 text-center shadow-xs space-y-3">
              <Building2 className="w-10 h-10 text-[#004b97] mx-auto" />
              <div>
                <h4 className="text-sm font-bold text-slate-900">JS WINDOW 본사 방문 안내</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed tabular-nums">
                  평일 08:30 ~ 18:30 / 토요일 09:00 ~ 16:00<br />
                  (방문 전 예약 시 전문 엔지니어 1:1 상담 가능)
                </p>
              </div>

              <div className="space-y-2 pt-1">
                <button
                  onClick={onOpenSurveyModal}
                  className="w-full py-3 bg-[#004b97] text-white text-xs font-bold rounded-xl hover:bg-[#003d7c] transition-colors cursor-pointer min-h-[44px]"
                >
                  쇼룸 방문 상담 예약
                </button>
                <a
                  href={`https://map.naver.com/p/search/${encodeURIComponent(COMPANY_INFO.factoryAddress)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3 bg-slate-100 text-slate-700 text-xs font-semibold rounded-xl hover:bg-slate-200 transition-colors flex items-center justify-center min-h-[44px]"
                >
                  네이버 지도에서 본사 공장 위치 확인
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
