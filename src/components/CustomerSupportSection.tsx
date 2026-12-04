import React, { useState } from 'react';
import { FAQS_DATA, COMPANY_INFO } from '../data/mockData';
import { createConsultation } from '../services/consultationApi';
import { NotificationDeliverySummary } from '../types';
import { NotificationDispatchCard } from './NotificationDispatchCard';
import {
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Phone,
  MessageSquare,
  CheckCircle2,
  Send,
  ShieldCheck
} from 'lucide-react';

interface CustomerSupportSectionProps {
  onOpenSurveyModal: () => void;
}

export const CustomerSupportSection: React.FC<CustomerSupportSectionProps> = ({
  onOpenSurveyModal
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [selectedFaqCategory, setSelectedFaqCategory] = useState<string>('전체');

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [content, setContent] = useState('');
  const [inquirySent, setInquirySent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [receiptCode, setReceiptCode] = useState('');
  const [notification, setNotification] = useState<NotificationDeliverySummary | null>(null);

  const faqCategories = ['전체', '시공/공정', '견적/비용', 'A/S보증', '자재/단열'];

  const filteredFaqs = FAQS_DATA.filter((item) => {
    if (selectedFaqCategory === '전체') return true;
    return item.category === selectedFaqCategory;
  });

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const handleQuickInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone || phone.replace(/[^0-9]/g, '').length < 8) {
      setSubmitError('정확한 연락처 번호를 입력해 주세요.');
      return;
    }
    setSubmitError('');
    setSubmitting(true);
    try {
      const created = await createConsultation({
        name: name.trim() || '빠른 문의 고객',
        phone: phone.trim(),
        message: content.trim(),
        source: '홈페이지 상담',
      });
      setReceiptCode(created.receiptCode);
      setNotification(created.notification ?? null);
      setInquirySent(true);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : '문의 접수 중 오류가 발생했습니다.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="py-4 bg-transparent">
      <div className="w-full px-4 space-y-5">
        {/* Header */}
        <div className="text-left space-y-1">
          <span className="text-[11px] font-bold text-amber-200 tracking-wider uppercase block">
            CUSTOMER SUPPORT & FAQ
          </span>
          <h2 className="text-xl font-extrabold text-white tracking-tight leading-snug">
            고객 지원 & 자주 묻는 질문
          </h2>
          <p className="text-xs text-white/85 leading-relaxed">
            창호 교체를 앞두고 궁금하신 모든 점을 알기 쉽게 정리해 드립니다.
          </p>
        </div>

        {/* 10-Year Warranty & Fast A/S Support Banner */}
        <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white rounded-3xl p-5 shadow-md border border-blue-800/40 space-y-3.5">
          <div className="space-y-2 text-left">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-blue-500/20 text-sky-300 text-[11px] font-bold rounded-lg border border-blue-500/30">
              <ShieldCheck className="w-3.5 h-3.5 text-sky-400" />
              직영 공장 10년 품질보증서 공식 발급
            </span>
            <h3 className="text-lg font-bold leading-snug">
              JS WINDOW 10년 안심 품질보증 & 전담 사후관리
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              정품 프로파일 변형, 핸들 및 오토락 구동 하드웨어, 복층유리 내부 결로 발생 등에 대해 직영 공장 10년 품질보증서를 발급하며 A/S 접수 시 48시간 이내 신속 방문 처리합니다.
            </p>
          </div>

          <button
            onClick={onOpenSurveyModal}
            className="w-full py-3 bg-white hover:bg-slate-100 text-slate-900 text-xs font-bold rounded-xl transition-all shadow-sm whitespace-nowrap cursor-pointer min-h-[44px]"
          >
            무료 방문실측 및 상담 신청
          </button>
        </div>

        {/* FAQ Section */}
        <div className="space-y-3">
          <h3 className="text-base font-bold text-white flex items-center gap-1.5">
            <HelpCircle className="w-4 h-4 text-amber-200" />
            자주 묻는 질문 (FAQ)
          </h3>

          {/* Category Filter */}
          <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {faqCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedFaqCategory(cat)}
                className={`px-3 py-2 text-xs font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[36px] ${
                  selectedFaqCategory === cat
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Accordion list */}
          <div className="space-y-2.5">
            {filteredFaqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs transition-all"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full p-4 text-left flex items-start justify-between gap-2.5 hover:bg-slate-50/50 transition-colors cursor-pointer min-h-[52px]"
                  >
                    <div className="flex items-start gap-2">
                      <span className="font-bold text-amber-700 text-xs mt-0.5 shrink-0">Q.</span>
                      <span className="text-xs font-bold text-slate-900 leading-snug">
                        {faq.question}
                      </span>
                    </div>
                    <div className="text-slate-400 shrink-0 mt-0.5">
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4 pt-1 border-t border-slate-100 text-xs text-slate-600 leading-relaxed bg-slate-50/50 animate-in fade-in duration-150">
                      <div className="flex items-start gap-2 pt-2">
                        <span className="font-bold text-emerald-600 text-xs shrink-0">A.</span>
                        <p>{faq.answer}</p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Direct Contact Phone Cards */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs space-y-3">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
            <Phone className="w-4 h-4 text-amber-600" />
            전화 빠른 상담 창구
          </h3>

          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100">
            <span className="text-[11px] text-slate-500 block mb-0.5">화성 본사 직영공장 대표전화</span>
            <a
              href={`tel:${COMPANY_INFO.mainPhone}`}
              className="text-lg font-black text-slate-900 hover:text-amber-700 transition-colors flex items-center gap-2 tabular-nums"
            >
              <Phone className="w-4 h-4 text-amber-600 shrink-0" />
              {COMPANY_INFO.mainPhone}
            </a>
            <span className="text-[11px] text-slate-400 mt-1 block tabular-nums">
              평일 08:30 ~ 18:30 / 토요일 09:00 ~ 16:00
            </span>
          </div>

          <div className="p-3.5 bg-amber-50/70 rounded-xl border border-amber-200/60">
            <span className="text-[11px] text-amber-800 font-bold block mb-0.5">무료 실측 직통 번호 (24시간 접수)</span>
            <a
              href={`tel:${COMPANY_INFO.mobilePhone}`}
              className="text-lg font-black text-amber-800 hover:text-amber-900 transition-colors flex items-center gap-2 tabular-nums"
            >
              <Phone className="w-4 h-4 text-amber-700 shrink-0" />
              {COMPANY_INFO.mobilePhone}
            </a>
            <span className="text-[11px] text-amber-800/80 mt-1 block">
              주말·야간에도 문자나 전화로 무료 실측 접수가 가능합니다.
            </span>
          </div>
        </div>

        {/* Quick Inquiry Form */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5 mb-1">
            <MessageSquare className="w-4 h-4 text-amber-600" />
            1:1 빠른 온라인 문의
          </h3>
          <p className="text-xs text-slate-500 mb-3.5 leading-relaxed">
            연락처와 궁금하신 점을 남겨주시면 담당 창호 엔지니어가 신속히 답변드립니다.
          </p>

          {inquirySent ? (
            <div className="p-5 bg-emerald-50 rounded-xl border border-emerald-200 text-center animate-in fade-in duration-150 space-y-2.5">
              <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
              <strong className="text-sm text-emerald-950 font-bold block">
                문의가 정상 접수되었습니다!
              </strong>
              {receiptCode && (
                <div className="inline-flex flex-col items-center bg-white border border-emerald-200 rounded-xl px-4 py-1.5">
                  <span className="text-[10px] font-bold text-slate-500">접수번호</span>
                  <span className="font-mono text-xs font-black text-[#004b97]">{receiptCode}</span>
                </div>
              )}
              <p className="text-xs text-emerald-700">
                담당 엔지니어가 확인 후 신속하게 연락드리겠습니다.
              </p>
              <NotificationDispatchCard notification={notification} />
              <button
                onClick={() => {
                  setInquirySent(false);
                  setName('');
                  setPhone('');
                  setContent('');
                  setReceiptCode('');
                  setNotification(null);
                }}
                className="mt-2 text-xs text-emerald-800 underline font-semibold min-h-[36px] px-3 cursor-pointer"
              >
                추가 문의 남기기
              </button>
            </div>
          ) : (
            <form onSubmit={handleQuickInquirySubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  성함
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="예: 김민준"
                  className="w-full px-3 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-600 min-h-[42px]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  연락처 *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="예: 010-0000-0000"
                  className="w-full px-3 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-600 min-h-[42px] tabular-nums"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  문의 내용
                </label>
                <textarea
                  rows={3}
                  required
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="예: 32평 아파트 발코니 외창만 교체 시 대략적인 견적과 일정이 궁금합니다."
                  className="w-full px-3 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-600 resize-none"
                />
              </div>

              {submitError && (
                <p className="text-[11px] font-semibold text-red-600">{submitError}</p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white text-xs font-bold rounded-xl shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer min-h-[44px]"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{submitting ? '접수 및 알림 전송 중...' : '문의 접수하기'}</span>
              </button>
              <p className="text-[11px] text-slate-400 text-center">
                접수 시 담당자(010-5891-7438)로 문자·카카오톡 알림이 전달됩니다.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
