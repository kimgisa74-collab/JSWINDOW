import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, Send, ShieldCheck, Factory, Search } from 'lucide-react';
import { COMPANY_INFO } from '../data/mockData';
import { createConsultation } from '../services/consultationApi';
import { NotificationDeliverySummary } from '../types';
import { NotificationDispatchCard } from './NotificationDispatchCard';

interface FreeSurveyModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialNotes?: string;
  onOpenConsultCenter?: (tab: 'admin' | 'customer', receiptCode?: string) => void;
}

export const FreeSurveyModal: React.FC<FreeSurveyModalProps> = ({
  isOpen,
  onClose,
  initialNotes = '',
  onOpenConsultCenter
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState(initialNotes);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [receiptCode, setReceiptCode] = useState('');
  const [notification, setNotification] = useState<NotificationDeliverySummary | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen && initialNotes) {
      setNotes(initialNotes);
    }
  }, [isOpen, initialNotes]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone || phone.replace(/[^0-9]/g, '').length < 8) {
      setError('정확한 연락처 번호를 입력해주세요.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      const created = await createConsultation({
        name: name.trim(),
        phone: phone.trim(),
        region: address.trim() || '수도권/미기재',
        preferredDate,
        message: notes.trim(),
        source: '무료 방문실측',
      });
      setReceiptCode(created.receiptCode);
      setNotification(created.notification ?? null);
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : '신청 접수 중 오류가 발생했습니다.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCloseReset = () => {
    setSubmitted(false);
    setName('');
    setPhone('');
    setAddress('');
    setPreferredDate('');
    setNotes('');
    setReceiptCode('');
    setNotification(null);
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-150"
      onClick={handleCloseReset}
    >
      <div
        className="bg-white rounded-t-3xl sm:rounded-3xl max-w-lg w-full max-h-[92vh] flex flex-col overflow-hidden shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile Drag Handle */}
        <div className="pt-2.5 pb-1 bg-slate-900 flex justify-center sm:hidden shrink-0">
          <div className="w-10 h-1.5 bg-slate-600 rounded-full" />
        </div>

        {/* Sheet / Modal Header */}
        <div className="bg-slate-900 text-white px-5 sm:px-6 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <Factory className="w-5 h-5 text-sky-400 shrink-0" />
            <div className="min-w-0">
              <h3 className="text-base font-bold truncate">무료 방문실측 & 1:1 맞춤상담</h3>
              <span className="text-[11px] text-slate-400 block truncate">
                출장비 0원 · 정밀 레이저 실측 & 확정견적 제공
              </span>
            </div>
          </div>
          <button
            onClick={handleCloseReset}
            className="min-h-[44px] min-w-[44px] -mr-2 flex items-center justify-center text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
            aria-label="닫기"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Sheet Body */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
          {submitted ? (
            <div className="py-6 text-center space-y-4 animate-in fade-in duration-200">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold text-slate-900">
                무료 방문실측 신청이 완료되었습니다!
              </h4>
              {receiptCode && (
                <div className="inline-flex flex-col items-center bg-blue-50 border border-blue-200 rounded-2xl px-5 py-2.5">
                  <span className="text-[11px] font-bold text-slate-500">접수번호</span>
                  <span className="font-mono text-base font-black text-[#004b97]">
                    {receiptCode}
                  </span>
                </div>
              )}
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-sm mx-auto">
                기재해주신 연락처(<strong className="text-slate-900 tabular-nums">{phone}</strong>)로
                JS WINDOW 본사 수석 실측 팀장이 30분 내로 연락드려 방문 시간을 확정해 드립니다.
              </p>
              <NotificationDispatchCard notification={notification} />
              <div className="pt-3 flex flex-wrap justify-center gap-2">
                {onOpenConsultCenter && receiptCode && (
                  <button
                    type="button"
                    onClick={() => {
                      const code = receiptCode;
                      handleCloseReset();
                      onOpenConsultCenter('customer', code);
                    }}
                    className="min-h-[44px] px-5 bg-[#004b97] hover:bg-[#003d7c] text-white text-xs font-bold rounded-xl transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    <Search className="w-3.5 h-3.5" />
                    <span>신청 내역 바로 조회하기</span>
                  </button>
                )}
                <button
                  onClick={handleCloseReset}
                  className="min-h-[44px] px-6 bg-slate-900 text-white text-xs font-semibold rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  확인 완료
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  고객 성함 *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="예: 홍길동"
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#004b97]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  연락처 (휴대폰 번호) *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    setError('');
                  }}
                  placeholder="예: 010-1234-5678"
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#004b97]"
                />
                {error && <span className="text-[11px] text-red-500 mt-1 block">{error}</span>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  시공 주소 또는 아파트명
                </label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="예: 서울시 송파구 잠실 엘스 33평"
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#004b97]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  방문 희망 일정
                </label>
                <input
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#004b97]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  특이사항 및 문의 메모
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="예: 거주 중이라 가구 보양이 필요합니다 / 주말 오전 희망"
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#004b97] resize-none"
                />
              </div>

              <div className="pt-2 space-y-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full min-h-[48px] bg-[#004b97] hover:bg-[#003d7c] disabled:opacity-60 text-white font-bold text-sm rounded-xl shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98]"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? '접수 및 알림 전송 중...' : '출장비 0원 무료 실측 예약 완료하기'}</span>
                </button>
                <p className="text-[11px] text-slate-500 text-center">
                  신청 즉시 담당자(010-5891-7438)로 문자·카카오톡 알림이 전달됩니다.
                </p>
              </div>

              <div className="pt-2 flex items-center justify-between text-xs text-slate-500">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  100% 무상 방문 실측
                </span>
                <a
                  href={`tel:${COMPANY_INFO.mobilePhone}`}
                  className="text-[#004b97] font-bold hover:underline tabular-nums"
                >
                  빠른 실측: {COMPANY_INFO.mobilePhone}
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
