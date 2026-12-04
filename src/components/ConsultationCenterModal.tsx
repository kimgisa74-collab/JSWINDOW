import React, { useEffect, useState, useCallback } from 'react';
import {
  ConsultationRecord,
  ConsultationSource,
  ConsultationStats,
  ConsultationStatus,
  PublicConsultationItem
} from '../types';
import {
  adminLogin,
  changeAdminPin,
  deleteAdminConsultation,
  exportConsultationsToCsv,
  fetchAdminConsultations,
  getRecentReceipts,
  getStoredAdminToken,
  lookupConsultationsByCode,
  lookupConsultationsByCustomer,
  RecentReceiptSummary,
  setStoredAdminToken,
  updateAdminConsultation,
  verifyAdminSession
} from '../services/consultationApi';
import { COMPANY_INFO } from '../data/mockData';
import {
  X,
  Search,
  ShieldCheck,
  Lock,
  LogOut,
  RefreshCw,
  Download,
  Phone,
  Calendar,
  MapPin,
  CheckCircle2,
  Clock,
  FileText,
  Trash2,
  Save,
  Copy,
  Check,
  KeyRound,
  MessageSquareText,
  ClipboardList,
  UserCheck,
  ArrowLeft,
  SlidersHorizontal
} from 'lucide-react';

interface ConsultationCenterModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: 'admin' | 'customer';
  initialReceiptCode?: string;
}

const ALL_STATUSES: ConsultationStatus[] = [
  '상담접수',
  '실측예약',
  '견적완료',
  '시공확정',
  '보류/취소',
];

const ALL_SOURCES: ConsultationSource[] = [
  '홈페이지 상담',
  '무료 방문실측',
  '실시간 셀프견적',
  '온라인 견적문의',
];

const STATUS_BADGE_STYLE: Record<ConsultationStatus, string> = {
  상담접수: 'bg-amber-50 text-amber-800 border-amber-200',
  실측예약: 'bg-blue-50 text-[#004b97] border-blue-200',
  견적완료: 'bg-indigo-50 text-indigo-800 border-indigo-200',
  시공확정: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  '보류/취소': 'bg-slate-100 text-slate-600 border-slate-200',
};

const PROGRESS_STEPS: ConsultationStatus[] = ['상담접수', '실측예약', '견적완료', '시공확정'];

function formatDateTime(iso: string): string {
  try {
    const d = new Date(iso);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    return `${y}.${m}.${day} ${hh}:${mm}`;
  } catch {
    return iso;
  }
}

export const ConsultationCenterModal: React.FC<ConsultationCenterModalProps> = ({
  isOpen,
  onClose,
  initialTab = 'admin',
  initialReceiptCode = '',
}) => {
  const [activeTab, setActiveTab] = useState<'admin' | 'customer'>(initialTab);

  // ---------------- Customer Lookup State ----------------
  const [lookupMethod, setLookupMethod] = useState<'code' | 'customer'>('code');
  const [lookupCode, setLookupCode] = useState('');
  const [lookupName, setLookupName] = useState('');
  const [lookupPhone, setLookupPhone] = useState('');
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState('');
  const [lookupResults, setLookupResults] = useState<PublicConsultationItem[] | null>(null);
  const [recentReceipts, setRecentReceipts] = useState<RecentReceiptSummary[]>([]);

  // ---------------- Admin State ----------------
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [authChecking, setAuthChecking] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  const [records, setRecords] = useState<ConsultationRecord[]>([]);
  const [stats, setStats] = useState<ConsultationStats>({
    total: 0,
    pending: 0,
    survey: 0,
    quoted: 0,
    confirmed: 0,
    cancelled: 0,
    todayCount: 0,
  });
  const [listLoading, setListLoading] = useState(false);
  const [listError, setListError] = useState('');

  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sourceFilter, setSourceFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [editStatus, setEditStatus] = useState<ConsultationStatus>('상담접수');
  const [editPreferredDate, setEditPreferredDate] = useState('');
  const [editReply, setEditReply] = useState('');
  const [editMemo, setEditMemo] = useState('');
  const [saving, setSaving] = useState(false);
  const [saveToast, setSaveToast] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // Admin PIN Change Dialog
  const [showPinChange, setShowPinChange] = useState(false);
  const [currentPin, setCurrentPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [pinChangeMsg, setPinChangeMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const selectedRecord = records.find((r) => r.id === selectedId) || null;

  const loadAdminList = useCallback(
    async (token: string, opts?: { status?: string; source?: string; q?: string }) => {
      setListLoading(true);
      setListError('');
      try {
        const res = await fetchAdminConsultations(token, {
          status: opts?.status ?? statusFilter,
          source: opts?.source ?? sourceFilter,
          q: opts?.q ?? searchQuery,
        });
        setRecords(res.items);
        setStats(res.stats);
        setSelectedId((prev) => {
          if (prev && res.items.some((it) => it.id === prev)) return prev;
          return res.items[0]?.id ?? null;
        });
      } catch (err) {
        const message = err instanceof Error ? err.message : '목록을 불러오지 못했습니다.';
        if (message.includes('인증')) {
          setStoredAdminToken(null);
          setAdminToken(null);
        }
        setListError(message);
      } finally {
        setListLoading(false);
      }
    },
    [statusFilter, sourceFilter, searchQuery]
  );

  // Sync modal open state & initial tab/code
  useEffect(() => {
    if (!isOpen) return;
    setActiveTab(initialTab);
    setRecentReceipts(getRecentReceipts());
    setConfirmDeleteId(null);

    if (initialReceiptCode) {
      setLookupMethod('code');
      setLookupCode(initialReceiptCode);
      setLookupLoading(true);
      setLookupError('');
      lookupConsultationsByCode(initialReceiptCode)
        .then((items) => setLookupResults(items))
        .catch((err) => setLookupError(err instanceof Error ? err.message : '조회에 실패했습니다.'))
        .finally(() => setLookupLoading(false));
    }

    const stored = getStoredAdminToken();
    if (stored) {
      setAuthChecking(true);
      verifyAdminSession(stored)
        .then((valid) => {
          if (valid) {
            setAdminToken(stored);
          } else {
            setStoredAdminToken(null);
            setAdminToken(null);
          }
        })
        .finally(() => setAuthChecking(false));
    }
  }, [isOpen, initialTab, initialReceiptCode]);

  // Reload list when authenticated or filters change
  useEffect(() => {
    if (!isOpen || activeTab !== 'admin' || !adminToken) return;
    const timer = setTimeout(() => {
      loadAdminList(adminToken);
    }, 150);
    return () => clearTimeout(timer);
  }, [isOpen, activeTab, adminToken, statusFilter, sourceFilter, searchQuery, loadAdminList]);

  // Populate editor fields when selected record changes
  useEffect(() => {
    if (!selectedRecord) return;
    setEditStatus(selectedRecord.status);
    setEditPreferredDate(selectedRecord.preferredDate || '');
    setEditReply(selectedRecord.adminReply || '');
    setEditMemo(selectedRecord.adminMemo || '');
    setConfirmDeleteId(null);
  }, [selectedRecord?.id, selectedRecord?.updatedAt]);

  if (!isOpen) return null;

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // Fallback ignored
    }
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 1800);
  };

  const handleCustomerLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLookupError('');
    setLookupLoading(true);
    try {
      const items =
        lookupMethod === 'code'
          ? await lookupConsultationsByCode(lookupCode)
          : await lookupConsultationsByCustomer(lookupName, lookupPhone);
      setLookupResults(items);
    } catch (err) {
      setLookupError(err instanceof Error ? err.message : '조회 중 오류가 발생했습니다.');
    } finally {
      setLookupLoading(false);
    }
  };

  const handleQuickLookupCode = async (code: string) => {
    setLookupMethod('code');
    setLookupCode(code);
    setLookupError('');
    setLookupLoading(true);
    try {
      const items = await lookupConsultationsByCode(code);
      setLookupResults(items);
    } catch (err) {
      setLookupError(err instanceof Error ? err.message : '조회 중 오류가 발생했습니다.');
    } finally {
      setLookupLoading(false);
    }
  };

  const handleAdminSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pinInput.trim()) return;
    setLoginLoading(true);
    setLoginError('');
    try {
      const token = await adminLogin(pinInput.trim());
      setAdminToken(token);
      setPinInput('');
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : '로그인에 실패했습니다.');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleAdminLogout = () => {
    setStoredAdminToken(null);
    setAdminToken(null);
    setRecords([]);
    setSelectedId(null);
    setShowPinChange(false);
  };

  const handleSaveRecord = async () => {
    if (!adminToken || !selectedRecord) return;
    setSaving(true);
    setSaveToast('');
    try {
      const updated = await updateAdminConsultation(adminToken, selectedRecord.id, {
        status: editStatus,
        preferredDate: editPreferredDate,
        adminReply: editReply,
        adminMemo: editMemo,
      });
      setRecords((prev) => prev.map((r) => (r.id === updated.id ? updated : r)));
      await loadAdminList(adminToken);
      setSaveToast('저장되었습니다. 고객 조회 화면에도 즉시 반영됩니다.');
      setTimeout(() => setSaveToast(''), 2800);
    } catch (err) {
      setListError(err instanceof Error ? err.message : '저장에 실패했습니다.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteRecord = async (id: string) => {
    if (!adminToken) return;
    try {
      await deleteAdminConsultation(adminToken, id);
      setConfirmDeleteId(null);
      await loadAdminList(adminToken);
    } catch (err) {
      setListError(err instanceof Error ? err.message : '삭제에 실패했습니다.');
    }
  };

  const handleChangePinSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminToken) return;
    setPinChangeMsg(null);
    try {
      await changeAdminPin(adminToken, currentPin.trim(), newPin.trim());
      setCurrentPin('');
      setNewPin('');
      setPinChangeMsg({ type: 'ok', text: '관리자 비밀번호가 변경되었습니다.' });
      setTimeout(() => {
        setShowPinChange(false);
        setPinChangeMsg(null);
      }, 1500);
    } catch (err) {
      setPinChangeMsg({
        type: 'err',
        text: err instanceof Error ? err.message : '비밀번호 변경에 실패했습니다.',
      });
    }
  };

  const replyTemplates = [
    {
      label: '실측 확정 안내',
      text: `안녕하세요 ${selectedRecord?.name || '고객'}님, JS WINDOW입니다. 요청하신 방문 실측 일정이 확정되었습니다. 화성 본사 수석 실측 팀장이 방문 전 미리 연락드린 후 무료 레이저 실측 및 정찰 견적서를 안내해 드리겠습니다.`,
    },
    {
      label: '견적 발송 완료',
      text: `${selectedRecord?.name || '고객'}님, 실측 결과를 반영한 LX Z:IN 뷰프레임 최종 정찰 견적서(철거·사다리차·보양·10년 보증 포함)를 안내해 드렸습니다. 시공 희망일 확정 시 직영공장에서 즉시 제작에 착수합니다.`,
    },
    {
      label: '해피콜 예정',
      text: `안녕하세요 ${selectedRecord?.name || '고객'}님, 상담 신청이 정상 접수되었습니다. 담당 창호 매니저가 순차적으로 연락드려 맞춤 견적과 무료 방문실측 일정을 안내해 드리겠습니다.`,
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-white w-full h-full sm:h-[92vh] sm:max-w-6xl sm:rounded-3xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header Bar */}
        <div className="px-4 sm:px-6 py-3.5 bg-slate-900 text-white flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#004b97] flex items-center justify-center shrink-0">
              <ClipboardList className="w-5 h-5 text-white" />
            </div>
            <div className="min-w-0">
              <div className="text-sm sm:text-base font-extrabold tracking-tight truncate">
                JS WINDOW 상담신청 조회 · 관리자
              </div>
              <div className="text-[11px] text-slate-400 truncate">
                홈페이지·실측예약·셀프견적 접수 내역 실시간 통합 관리
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Segmented Mode Switcher */}
            <div className="inline-flex p-0.5 bg-slate-800 rounded-xl border border-slate-700">
              <button
                type="button"
                onClick={() => setActiveTab('customer')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'customer'
                    ? 'bg-white text-slate-900'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                내 상담 조회
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('admin')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer flex items-center gap-1 whitespace-nowrap ${
                  activeTab === 'admin'
                    ? 'bg-[#004b97] text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Lock className="w-3 h-3" />
                <span>관리자 화면</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="닫기"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* ===================== TAB 1: CUSTOMER LOOKUP ===================== */}
        {activeTab === 'customer' && (
          <div className="flex-1 overflow-y-auto bg-slate-50/70 p-4 sm:p-6">
            <div className="max-w-3xl mx-auto space-y-6">
              {/* Lookup Card */}
              <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-black text-slate-900">내 상담신청 진행 현황 조회</h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      접수번호 또는 신청하신 성함·연락처로 진행 상태와 담당자 답변을 확인할 수 있습니다.
                    </p>
                  </div>
                  <div className="inline-flex p-1 bg-slate-100 rounded-xl self-start">
                    <button
                      type="button"
                      onClick={() => {
                        setLookupMethod('code');
                        setLookupError('');
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                        lookupMethod === 'code'
                          ? 'bg-white text-[#004b97] shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      접수번호로 조회
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setLookupMethod('customer');
                        setLookupError('');
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                        lookupMethod === 'customer'
                          ? 'bg-white text-[#004b97] shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      성함·연락처로 조회
                    </button>
                  </div>
                </div>

                <form onSubmit={handleCustomerLookup} className="space-y-3">
                  {lookupMethod === 'code' ? (
                    <div className="flex flex-col sm:flex-row gap-2.5">
                      <div className="relative flex-1">
                        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          required
                          value={lookupCode}
                          onChange={(e) => setLookupCode(e.target.value)}
                          placeholder="예: JS-20261119-8421"
                          className="w-full min-h-[46px] pl-10 pr-4 text-sm bg-slate-50 border border-slate-200 rounded-xl font-mono focus:outline-none focus:border-[#004b97]"
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={lookupLoading}
                        className="min-h-[46px] px-6 bg-[#004b97] hover:bg-[#003d7c] disabled:opacity-60 text-white text-sm font-bold rounded-xl transition-colors cursor-pointer shrink-0"
                      >
                        {lookupLoading ? '조회 중...' : '조회하기'}
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                      <input
                        type="text"
                        required
                        value={lookupName}
                        onChange={(e) => setLookupName(e.target.value)}
                        placeholder="신청 고객 성함 (예: 김민수)"
                        className="sm:col-span-4 min-h-[46px] px-3.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#004b97]"
                      />
                      <input
                        type="tel"
                        required
                        value={lookupPhone}
                        onChange={(e) => setLookupPhone(e.target.value)}
                        placeholder="연락처 (예: 010-4821-3910)"
                        className="sm:col-span-5 min-h-[46px] px-3.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#004b97]"
                      />
                      <button
                        type="submit"
                        disabled={lookupLoading}
                        className="sm:col-span-3 min-h-[46px] px-5 bg-[#004b97] hover:bg-[#003d7c] disabled:opacity-60 text-white text-sm font-bold rounded-xl transition-colors cursor-pointer"
                      >
                        {lookupLoading ? '조회 중...' : '조회하기'}
                      </button>
                    </div>
                  )}

                  {lookupError && (
                    <p className="text-xs font-semibold text-red-600">{lookupError}</p>
                  )}
                </form>

                {/* Recent receipts on this device */}
                {recentReceipts.length > 0 && (
                  <div className="pt-3 border-t border-slate-100 space-y-2">
                    <div className="text-[11px] font-bold text-slate-500">
                      이 기기에서 최근 접수한 내역 (클릭 시 바로 조회)
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {recentReceipts.map((item) => (
                        <button
                          key={item.receiptCode}
                          type="button"
                          onClick={() => handleQuickLookupCode(item.receiptCode)}
                          className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-blue-50 hover:text-[#004b97] text-slate-700 text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5 border border-slate-200"
                        >
                          <span className="font-mono font-bold">{item.receiptCode}</span>
                          <span className="text-slate-400">·</span>
                          <span>{item.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Lookup Results */}
              {lookupResults !== null && (
                <div className="space-y-4">
                  {lookupResults.length === 0 ? (
                    <div className="bg-white rounded-3xl border border-slate-200 p-10 text-center space-y-2">
                      <FileText className="w-8 h-8 text-slate-300 mx-auto" />
                      <div className="text-sm font-bold text-slate-800">
                        일치하는 상담신청 내역을 찾을 수 없습니다.
                      </div>
                      <p className="text-xs text-slate-500">
                        접수번호 또는 신청 시 입력하신 성함과 연락처를 다시 확인해 주세요.
                        문의사항은 대표번호 {COMPANY_INFO.mainPhone}로 연락 부탁드립니다.
                      </p>
                    </div>
                  ) : (
                    lookupResults.map((item) => {
                      const stepIndex = PROGRESS_STEPS.indexOf(item.status);
                      return (
                        <article
                          key={item.id}
                          className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-5"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-100">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-mono text-xs font-extrabold text-[#004b97]">
                                  {item.receiptCode}
                                </span>
                                <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                                  {item.source}
                                </span>
                              </div>
                              <h3 className="text-base sm:text-lg font-black text-slate-900 mt-1">
                                {item.name} 고객님 · {item.buildingType} {item.pyeong}
                              </h3>
                              <div className="text-xs text-slate-500 mt-0.5 tabular-nums">
                                접수일시 {formatDateTime(item.createdAt)} · 연락처 {item.phoneMasked}
                              </div>
                            </div>
                            <span
                              className={`px-3 py-1 rounded-xl border text-xs font-extrabold ${STATUS_BADGE_STYLE[item.status]}`}
                            >
                              {item.status}
                            </span>
                          </div>

                          {/* 4-Step Progress Stepper */}
                          {item.status !== '보류/취소' && (
                            <div className="grid grid-cols-4 gap-2">
                              {PROGRESS_STEPS.map((st, idx) => {
                                const done = stepIndex >= idx;
                                const isCurrent = stepIndex === idx;
                                return (
                                  <div
                                    key={st}
                                    className={`rounded-xl p-2.5 border text-center transition-colors ${
                                      isCurrent
                                        ? 'bg-blue-50 border-[#004b97] text-[#004b97]'
                                        : done
                                        ? 'bg-emerald-50/60 border-emerald-200 text-emerald-800'
                                        : 'bg-slate-50 border-slate-200 text-slate-400'
                                    }`}
                                  >
                                    <div className="text-[10px] font-mono font-bold">0{idx + 1}</div>
                                    <div className="text-xs font-extrabold mt-0.5">{st}</div>
                                  </div>
                                );
                              })}
                            </div>
                          )}

                          {/* Application Detail Grid */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-slate-50 rounded-2xl p-4 border border-slate-200/80">
                            <div>
                              <span className="text-slate-500 block">시공 지역 / 단지</span>
                              <strong className="text-slate-900 font-bold mt-0.5 block">
                                {item.region}
                              </strong>
                            </div>
                            <div>
                              <span className="text-slate-500 block">시공 범위 / 관심 제품</span>
                              <strong className="text-slate-900 font-bold mt-0.5 block">
                                {item.scope} · {item.productSpec}
                              </strong>
                            </div>
                            {item.estimateRange && (
                              <div>
                                <span className="text-slate-500 block">안내 예상 견적</span>
                                <strong className="text-[#004b97] font-extrabold mt-0.5 block tabular-nums">
                                  {item.estimateRange}
                                </strong>
                              </div>
                            )}
                            {item.preferredDate && (
                              <div>
                                <span className="text-slate-500 block">방문 실측 희망일</span>
                                <strong className="text-slate-900 font-bold mt-0.5 block tabular-nums">
                                  {item.preferredDate}
                                </strong>
                              </div>
                            )}
                          </div>

                          {item.message && (
                            <div className="space-y-1">
                              <div className="text-xs font-bold text-slate-600">접수하신 문의 내용</div>
                              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-700 whitespace-pre-line leading-relaxed">
                                {item.message}
                              </div>
                            </div>
                          )}

                          {/* Official Admin Reply */}
                          <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-4 space-y-1.5">
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-extrabold text-[#004b97] flex items-center gap-1.5">
                                <ShieldCheck className="w-4 h-4" />
                                JS WINDOW 담당자 안내 답변
                              </span>
                              <span className="text-[11px] text-slate-500 tabular-nums">
                                최근 업데이트 {formatDateTime(item.updatedAt)}
                              </span>
                            </div>
                            {item.adminReply ? (
                              <p className="text-xs sm:text-sm text-slate-800 leading-relaxed whitespace-pre-line pt-1">
                                {item.adminReply}
                              </p>
                            ) : (
                              <p className="text-xs text-slate-600 pt-1">
                                담당 창호 매니저가 접수 내용을 확인 중입니다. 빠른 상담이 필요하시면 실측직통{' '}
                                <a
                                  href={`tel:${COMPANY_INFO.mobilePhone}`}
                                  className="font-bold text-[#004b97] underline tabular-nums"
                                >
                                  {COMPANY_INFO.mobilePhone}
                                </a>
                                로 연락해 주세요.
                              </p>
                            )}
                          </div>
                        </article>
                      );
                    })
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ===================== TAB 2: ADMIN CONSOLE ===================== */}
        {activeTab === 'admin' && (
          <div className="flex-1 flex flex-col min-h-0 bg-slate-50/70">
            {authChecking ? (
              <div className="flex-1 flex items-center justify-center text-sm text-slate-500">
                관리자 세션을 확인하고 있습니다...
              </div>
            ) : !adminToken ? (
              /* Admin PIN Login Screen */
              <div className="flex-1 flex items-center justify-center p-5">
                <div className="w-full max-w-md bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
                  <div className="text-center space-y-2">
                    <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#004b97] flex items-center justify-center mx-auto">
                      <Lock className="w-6 h-6" />
                    </div>
                    <h2 className="text-xl font-black text-slate-900">JS WINDOW 관리자 로그인</h2>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      홈페이지·실측예약·셀프견적으로 접수된 전체 고객 상담 내역을 조회하고
                      진행 상태 및 답변을 관리할 수 있습니다.
                    </p>
                  </div>

                  <form onSubmit={handleAdminSignIn} className="space-y-4">
                    <label className="block space-y-1.5">
                      <span className="text-xs font-bold text-slate-700">관리자 비밀번호 (PIN)</span>
                      <input
                        type="password"
                        autoFocus
                        required
                        value={pinInput}
                        onChange={(e) => {
                          setPinInput(e.target.value);
                          setLoginError('');
                        }}
                        placeholder="비밀번호 입력"
                        className="w-full min-h-[48px] px-4 text-base tracking-widest bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#004b97] text-center font-bold"
                      />
                    </label>

                    {loginError && (
                      <div className="text-xs font-semibold text-red-600 text-center">
                        {loginError}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={loginLoading}
                      className="w-full min-h-[48px] bg-[#004b97] hover:bg-[#003d7c] disabled:opacity-60 text-white text-sm font-extrabold rounded-xl transition-colors cursor-pointer"
                    >
                      {loginLoading ? '확인 중...' : '관리자 화면 접속'}
                    </button>
                  </form>

                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs text-slate-600 flex items-start gap-2.5">
                    <KeyRound className="w-4 h-4 text-[#004b97] shrink-0 mt-0.5" />
                    <div className="leading-relaxed">
                      <strong className="text-slate-900">초기 비밀번호 안내:</strong>{' '}
                      <span className="font-mono font-extrabold text-[#004b97]">7438</span>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        로그인 후 우측 상단 [비밀번호 변경]에서 언제든지 새 비밀번호로 변경할 수 있습니다.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* Authenticated Admin Dashboard */
              <div className="flex-1 flex flex-col min-h-0">
                {/* KPI & Action Strip */}
                <div className="px-4 sm:px-6 py-3.5 bg-white border-b border-slate-200 space-y-3 shrink-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 flex-1 min-w-[260px]">
                      <div className="px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200/80">
                        <div className="text-[11px] font-semibold text-slate-500">전체 상담</div>
                        <div className="text-lg font-black text-slate-900 tabular-nums">
                          {stats.total}건
                          <span className="text-[11px] font-bold text-[#004b97] ml-1.5">
                            오늘 +{stats.todayCount}
                          </span>
                        </div>
                      </div>
                      <div className="px-3.5 py-2 rounded-xl bg-amber-50/70 border border-amber-200/80">
                        <div className="text-[11px] font-semibold text-amber-800">신규 접수</div>
                        <div className="text-lg font-black text-amber-900 tabular-nums">
                          {stats.pending}건
                        </div>
                      </div>
                      <div className="px-3.5 py-2 rounded-xl bg-blue-50/70 border border-blue-200/80">
                        <div className="text-[11px] font-semibold text-[#004b97]">실측 예약</div>
                        <div className="text-lg font-black text-[#004b97] tabular-nums">
                          {stats.survey}건
                        </div>
                      </div>
                      <div className="px-3.5 py-2 rounded-xl bg-emerald-50/70 border border-emerald-200/80">
                        <div className="text-[11px] font-semibold text-emerald-800">견적·시공확정</div>
                        <div className="text-lg font-black text-emerald-900 tabular-nums">
                          {stats.quoted + stats.confirmed}건
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => loadAdminList(adminToken)}
                        className="min-h-[36px] px-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                      >
                        <RefreshCw className={`w-3.5 h-3.5 ${listLoading ? 'animate-spin' : ''}`} />
                        <span>새로고침</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => exportConsultationsToCsv(records)}
                        className="min-h-[36px] px-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5 text-emerald-700" />
                        <span>엑셀(CSV)</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setShowPinChange((v) => !v);
                          setPinChangeMsg(null);
                        }}
                        className="min-h-[36px] px-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                      >
                        <KeyRound className="w-3.5 h-3.5 text-[#004b97]" />
                        <span>비밀번호 변경</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleAdminLogout}
                        className="min-h-[36px] px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>로그아웃</span>
                      </button>
                    </div>
                  </div>

                  {/* Inline PIN Change Panel */}
                  {showPinChange && (
                    <form
                      onSubmit={handleChangePinSubmit}
                      className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-wrap items-center gap-2.5"
                    >
                      <span className="text-xs font-extrabold text-slate-800 mr-1">
                        관리자 비밀번호 변경
                      </span>
                      <input
                        type="password"
                        required
                        value={currentPin}
                        onChange={(e) => setCurrentPin(e.target.value)}
                        placeholder="현재 비밀번호"
                        className="h-9 px-3 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#004b97]"
                      />
                      <input
                        type="password"
                        required
                        value={newPin}
                        onChange={(e) => setNewPin(e.target.value)}
                        placeholder="새 비밀번호 (4자리 이상)"
                        className="h-9 px-3 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#004b97]"
                      />
                      <button
                        type="submit"
                        className="h-9 px-4 rounded-lg bg-[#004b97] hover:bg-[#003d7c] text-white text-xs font-bold cursor-pointer"
                      >
                        변경 적용
                      </button>
                      {pinChangeMsg && (
                        <span
                          className={`text-xs font-bold ${
                            pinChangeMsg.type === 'ok' ? 'text-emerald-700' : 'text-red-600'
                          }`}
                        >
                          {pinChangeMsg.text}
                        </span>
                      )}
                    </form>
                  )}

                  {/* Search & Filter Toolbar */}
                  <div className="flex flex-col lg:flex-row lg:items-center gap-2.5">
                    <div className="relative flex-1">
                      <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="고객명, 연락처, 접수번호, 지역, 문의내용 검색..."
                        className="w-full h-10 pl-9 pr-3 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#004b97]"
                      />
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {(['all', ...ALL_STATUSES] as const).map((st) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() => setStatusFilter(st)}
                          className={`h-9 px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                            statusFilter === st
                              ? 'bg-[#004b97] text-white'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                        >
                          {st === 'all' ? '전체 상태' : st}
                        </button>
                      ))}

                      <div className="relative flex items-center">
                        <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 pointer-events-none" />
                        <select
                          value={sourceFilter}
                          onChange={(e) => setSourceFilter(e.target.value)}
                          className="h-9 pl-7 pr-3 rounded-lg bg-slate-100 border border-slate-200 text-xs font-bold text-slate-700 focus:outline-none focus:border-[#004b97]"
                        >
                          <option value="all">전체 유입경로</option>
                          {ALL_SOURCES.map((src) => (
                            <option key={src} value={src}>
                              {src}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                </div>

                {listError && (
                  <div className="px-6 py-2 bg-red-50 border-b border-red-200 text-xs font-semibold text-red-700">
                    {listError}
                  </div>
                )}

                {/* Master-Detail Split Body */}
                <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 min-h-0 overflow-hidden">
                  {/* Left Master List */}
                  <div
                    className={`lg:col-span-5 border-r border-slate-200 bg-white overflow-y-auto divide-y divide-slate-100 ${
                      selectedRecord ? 'hidden lg:block' : 'block'
                    }`}
                  >
                    {records.length === 0 ? (
                      <div className="p-10 text-center space-y-2">
                        <ClipboardList className="w-8 h-8 text-slate-300 mx-auto" />
                        <div className="text-sm font-bold text-slate-700">
                          조건에 맞는 상담신청 내역이 없습니다.
                        </div>
                        <p className="text-xs text-slate-500">
                          필터를 초기화하거나 새로운 상담 접수를 확인해 주세요.
                        </p>
                      </div>
                    ) : (
                      records.map((item) => {
                        const isSelected = item.id === selectedId;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setSelectedId(item.id)}
                            className={`w-full p-4 text-left transition-colors cursor-pointer block ${
                              isSelected
                                ? 'bg-blue-50/70 border-l-4 border-l-[#004b97]'
                                : 'hover:bg-slate-50 border-l-4 border-l-transparent'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-mono text-[11px] font-bold text-slate-500">
                                {item.receiptCode}
                              </span>
                              <span
                                className={`px-2 py-0.5 rounded-md border text-[10px] font-extrabold ${STATUS_BADGE_STYLE[item.status]}`}
                              >
                                {item.status}
                              </span>
                            </div>

                            <div className="mt-1.5 flex items-baseline justify-between gap-2">
                              <span className="text-sm font-black text-slate-900">
                                {item.name}
                                <span className="text-xs font-semibold text-slate-500 ml-1.5 tabular-nums">
                                  {item.phone}
                                </span>
                              </span>
                              <span className="text-[11px] text-slate-400 tabular-nums shrink-0">
                                {formatDateTime(item.createdAt)}
                              </span>
                            </div>

                            <div className="mt-1 text-xs text-slate-600 truncate">
                              {item.region} · {item.buildingType} {item.pyeong} · {item.scope}
                            </div>

                            <div className="mt-2 flex items-center justify-between gap-2 text-[11px]">
                              <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-semibold">
                                {item.source}
                              </span>
                              <div className="flex items-center gap-2">
                                {item.adminReply && (
                                  <span className="text-[#004b97] font-bold flex items-center gap-0.5">
                                    <MessageSquareText className="w-3 h-3" />
                                    답변완료
                                  </span>
                                )}
                                {item.estimateRange && (
                                  <span className="font-bold text-slate-700 tabular-nums">
                                    {item.estimateRange}
                                  </span>
                                )}
                              </div>
                            </div>
                          </button>
                        );
                      })
                    )}
                  </div>

                  {/* Right Detail Inspector & Editor */}
                  <div
                    className={`lg:col-span-7 overflow-y-auto p-4 sm:p-6 bg-slate-50/70 ${
                      selectedRecord ? 'block' : 'hidden lg:flex lg:items-center lg:justify-center'
                    }`}
                  >
                    {!selectedRecord ? (
                      <div className="text-center text-sm text-slate-400 space-y-2">
                        <UserCheck className="w-9 h-9 mx-auto text-slate-300" />
                        <div>좌측 목록에서 상담신청 건을 선택하면 상세 내역과 관리 화면이 표시됩니다.</div>
                      </div>
                    ) : (
                      <div className="space-y-5 max-w-2xl mx-auto">
                        {/* Mobile Back Button */}
                        <button
                          type="button"
                          onClick={() => setSelectedId(null)}
                          className="lg:hidden inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 cursor-pointer"
                        >
                          <ArrowLeft className="w-4 h-4" />
                          <span>목록으로 돌아가기</span>
                        </button>

                        {/* Top Customer Summary Card */}
                        <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
                          <div className="flex flex-wrap items-start justify-between gap-3 pb-3.5 border-b border-slate-100">
                            <div>
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => handleCopyCode(selectedRecord.receiptCode)}
                                  className="inline-flex items-center gap-1 font-mono text-xs font-extrabold text-[#004b97] hover:underline cursor-pointer"
                                  title="접수번호 복사"
                                >
                                  <span>{selectedRecord.receiptCode}</span>
                                  {copiedCode === selectedRecord.receiptCode ? (
                                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                                  ) : (
                                    <Copy className="w-3 h-3" />
                                  )}
                                </button>
                                <span className="text-[11px] px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-bold">
                                  {selectedRecord.source}
                                </span>
                              </div>
                              <h3 className="text-xl font-black text-slate-900 mt-1">
                                {selectedRecord.name} 고객님
                              </h3>
                              <div className="text-xs text-slate-500 mt-0.5 tabular-nums flex items-center gap-1.5">
                                <Clock className="w-3.5 h-3.5" />
                                <span>접수 {formatDateTime(selectedRecord.createdAt)}</span>
                              </div>
                            </div>

                            <div className="flex items-center gap-2">
                              <a
                                href={`tel:${selectedRecord.phone}`}
                                className="min-h-[38px] px-3.5 rounded-xl bg-[#004b97] hover:bg-[#003d7c] text-white text-xs font-bold flex items-center gap-1.5 tabular-nums"
                              >
                                <Phone className="w-3.5 h-3.5" />
                                <span>{selectedRecord.phone}</span>
                              </a>
                              {confirmDeleteId === selectedRecord.id ? (
                                <div className="flex items-center gap-1">
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteRecord(selectedRecord.id)}
                                    className="min-h-[38px] px-3 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold cursor-pointer"
                                  >
                                    삭제 확인
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeleteId(null)}
                                    className="min-h-[38px] px-2.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold cursor-pointer"
                                  >
                                    취소
                                  </button>
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(selectedRecord.id)}
                                  className="min-h-[38px] min-w-[38px] rounded-xl border border-slate-200 hover:border-red-300 hover:text-red-600 text-slate-400 flex items-center justify-center cursor-pointer"
                                  title="상담 내역 삭제"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              )}
                            </div>
                          </div>

                          {/* Metadata Grid */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                              <span className="text-slate-500 flex items-center gap-1">
                                <MapPin className="w-3.5 h-3.5" /> 시공 지역 / 단지
                              </span>
                              <strong className="text-slate-900 font-bold mt-1 block">
                                {selectedRecord.region}
                              </strong>
                            </div>
                            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                              <span className="text-slate-500 block">주거 형태 · 평형 · 범위</span>
                              <strong className="text-slate-900 font-bold mt-1 block">
                                {selectedRecord.buildingType} · {selectedRecord.pyeong} · {selectedRecord.scope}
                              </strong>
                            </div>
                            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                              <span className="text-slate-500 block">관심 LX 제품 사양</span>
                              <strong className="text-slate-900 font-bold mt-1 block">
                                {selectedRecord.productSpec}
                              </strong>
                            </div>
                            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                              <span className="text-slate-500 block">예상 견적 범위</span>
                              <strong className="text-[#004b97] font-extrabold mt-1 block tabular-nums">
                                {selectedRecord.estimateRange || '방문 실측 후 정찰 견적 안내'}
                              </strong>
                            </div>
                          </div>

                          {/* Customer Message */}
                          <div>
                            <div className="text-xs font-bold text-slate-600 mb-1.5">
                              고객 문의 내용
                            </div>
                            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs sm:text-sm text-slate-800 whitespace-pre-line leading-relaxed">
                              {selectedRecord.message || '별도 기재된 문의 내용이 없습니다.'}
                            </div>
                          </div>
                        </div>

                        {/* Status, Schedule, Official Reply & Internal Memo Editor */}
                        <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
                          <div className="flex items-center justify-between">
                            <h4 className="text-sm font-black text-slate-900">
                              진행 상태 및 담당자 답변 관리
                            </h4>
                            <span className="text-[11px] text-slate-400 tabular-nums">
                              수정일 {formatDateTime(selectedRecord.updatedAt)}
                            </span>
                          </div>

                          {/* Status Selector */}
                          <div className="space-y-1.5">
                            <span className="text-xs font-bold text-slate-700 block">진행 상태</span>
                            <div className="flex flex-wrap gap-1.5">
                              {ALL_STATUSES.map((st) => (
                                <button
                                  key={st}
                                  type="button"
                                  onClick={() => setEditStatus(st)}
                                  className={`min-h-[36px] px-3.5 rounded-xl text-xs font-extrabold border transition-all cursor-pointer ${
                                    editStatus === st
                                      ? 'bg-[#004b97] text-white border-[#004b97] shadow-xs'
                                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                                  }`}
                                >
                                  {st}
                                </button>
                              ))}
                            </div>
                          </div>

                          {/* Preferred Survey Date */}
                          <label className="block space-y-1">
                            <span className="text-xs font-bold text-slate-700 flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5 text-[#004b97]" />
                              방문 실측 예정일
                            </span>
                            <input
                              type="date"
                              value={editPreferredDate}
                              onChange={(e) => setEditPreferredDate(e.target.value)}
                              className="w-full sm:w-56 h-10 px-3 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#004b97]"
                            />
                          </label>

                          {/* Customer Official Reply */}
                          <div className="space-y-1.5">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-xs font-bold text-slate-700">
                                고객 안내 공식 답변 (고객 조회 화면에 노출)
                              </span>
                              <div className="flex flex-wrap gap-1">
                                {replyTemplates.map((tpl) => (
                                  <button
                                    key={tpl.label}
                                    type="button"
                                    onClick={() => setEditReply(tpl.text)}
                                    className="px-2 py-1 rounded-md bg-blue-50 hover:bg-blue-100 text-[#004b97] text-[10px] font-bold cursor-pointer transition-colors"
                                  >
                                    + {tpl.label}
                                  </button>
                                ))}
                              </div>
                            </div>
                            <textarea
                              rows={4}
                              value={editReply}
                              onChange={(e) => setEditReply(e.target.value)}
                              placeholder="고객님이 '내 상담 조회'에서 확인할 수 있는 공식 안내 답변을 입력하세요."
                              className="w-full p-3 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#004b97] resize-y"
                            />
                          </div>

                          {/* Internal Admin Memo */}
                          <label className="block space-y-1">
                            <span className="text-xs font-bold text-slate-700">
                              내부 관리자 메모 (고객에게 비공개)
                            </span>
                            <textarea
                              rows={2}
                              value={editMemo}
                              onChange={(e) => setEditMemo(e.target.value)}
                              placeholder="담당 팀장 배정, 최종 확정 금액, 특이사항 등 내부 관리용 메모"
                              className="w-full p-3 text-xs sm:text-sm bg-amber-50/40 border border-amber-200/80 rounded-xl focus:outline-none focus:border-amber-500 resize-y"
                            />
                          </label>

                          <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
                            {saveToast ? (
                              <span className="text-xs font-bold text-emerald-700 flex items-center gap-1.5">
                                <CheckCircle2 className="w-4 h-4" />
                                {saveToast}
                              </span>
                            ) : (
                              <span className="text-[11px] text-slate-400">
                                저장 즉시 고객 조회 화면과 관리자 목록에 반영됩니다.
                              </span>
                            )}
                            <button
                              type="button"
                              disabled={saving}
                              onClick={handleSaveRecord}
                              className="min-h-[44px] px-6 rounded-xl bg-[#004b97] hover:bg-[#003d7c] disabled:opacity-60 text-white text-xs sm:text-sm font-extrabold flex items-center gap-1.5 cursor-pointer shadow-xs"
                            >
                              <Save className="w-4 h-4" />
                              <span>{saving ? '저장 중...' : '변경사항 저장'}</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
