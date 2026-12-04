import React, { useState, useMemo, useEffect } from 'react';
import { BuildingType, NotificationDeliverySummary } from '../types';
import {
  Calculator,
  CheckCircle2,
  FileCheck,
  Send,
  Search
} from 'lucide-react';
import { createConsultation } from '../services/consultationApi';
import { NotificationDispatchCard } from './NotificationDispatchCard';

interface QuoteCalculatorProps {
  initialPyeong?: number;
  initialCategory?: string;
  onSuccessSubmit?: () => void;
  onOpenConsultCenter?: (tab: 'admin' | 'customer', receiptCode?: string) => void;
}

export const QuoteCalculator: React.FC<QuoteCalculatorProps> = ({
  initialPyeong = 32,
  initialCategory = 'apartment',
  onSuccessSubmit,
  onOpenConsultCenter
}) => {
  const [buildingType, setBuildingType] = useState<BuildingType>(
    initialCategory === 'villa' ? 'villa' : 'apartment'
  );
  const [pyeong, setPyeong] = useState<number>(initialPyeong);

  useEffect(() => {
    setPyeong(initialPyeong);
  }, [initialPyeong]);

  useEffect(() => {
    setBuildingType(initialCategory === 'villa' ? 'villa' : 'apartment');
  }, [initialCategory]);
  const [scope, setScope] = useState<'all' | 'external' | 'internal' | 'partial'>('all');
  const [brand, setBrand] = useState<string>('VUE_250');
  const [glassGrade, setGlassGrade] = useState<'standard' | 'lowe' | 'triple'>('standard');

  // Customer Contact Info for On-site Survey
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [address, setAddress] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [receiptCode, setReceiptCode] = useState('');
  const [notification, setNotification] = useState<NotificationDeliverySummary | null>(null);
  const [phoneError, setPhoneError] = useState('');

  // Calculate realistic cost based on pyeong, scope, brand, and glass
  const calculatedEstimate = useMemo(() => {
    // Full-replacement baseline min/max (in 10,000 KRW = 만원)
    // Exact anchor points (VUE_250 + 26mm lowe):
    // 24평: 810만 ~ 1,102만 / 32평: 1,050만 ~ 1,404만 / 38평: 1,230만 ~ 1,631만 / 48평: 1,450만 ~ 2,009만
    const fullMinBase =
      pyeong <= 39
        ? 90 + pyeong * 30
        : pyeong <= 48
        ? 1400 + (pyeong - 40) * 6.25
        : 1450 + (pyeong - 48) * 25;
    const fullMaxBase = (180 + pyeong * 35) * 1.08;

    let scopeMultiplier = 1.0;
    if (scope === 'all') {
      scopeMultiplier = 1.0;
    } else if (scope === 'external') {
      scopeMultiplier = 0.65;
    } else if (scope === 'internal') {
      scopeMultiplier = 0.45;
    } else {
      scopeMultiplier = 0.32;
    }

    // LX Z:IN Vue Frame line multipliers
    let brandMultiplier = 1.0;
    if (brand === 'VUE_285') brandMultiplier = 1.12;
    if (brand === 'VUE_265') brandMultiplier = 1.06;
    if (brand === 'VUE_250') brandMultiplier = 1.0;
    if (brand === 'VUE_230WS') brandMultiplier = 0.96;

    // Glass multiplier (standard 26mm default = 1.0)
    let glassMultiplier = 1.0;
    if (glassGrade === 'standard') glassMultiplier = 1.0;
    if (glassGrade === 'lowe') glassMultiplier = 1.05;
    if (glassGrade === 'triple') glassMultiplier = 1.12;

    const totalMultiplier = scopeMultiplier * brandMultiplier * glassMultiplier;
    let minAmount = Math.round(fullMinBase * totalMultiplier);
    let maxAmount = Math.round(fullMaxBase * totalMultiplier);

    if (scope === 'all') {
      const minFloor =
        pyeong >= 40 ? 1400 : pyeong >= 30 ? 1000 : pyeong >= 20 ? 800 : 0;
      if (minFloor > 0 && minAmount < minFloor) {
        minAmount = minFloor;
        maxAmount = Math.max(maxAmount, Math.round(minFloor * 1.2));
      }
    }

    const average = Math.round((minAmount + maxAmount) / 2);

    return {
      minAmount,
      maxAmount,
      average
    };
  }, [pyeong, scope, brand, glassGrade]);

  const brandLabel =
    brand === 'VUE_285'
      ? 'LX Z:IN 뷰프레임 285S(베젤리스) 프리미엄'
      : brand === 'VUE_265'
      ? 'LX Z:IN 뷰프레임 145S/265S (알루미늄 레일)'
      : brand === 'VUE_230WS'
      ? 'LX Z:IN 뷰프레임 230WS 분합문 · 130IS/250IS'
      : 'LX Z:IN 뷰프레임 140S/250S (다중챔버)';

  const glassLabel =
    glassGrade === 'triple'
      ? '28mm 슈퍼더블로이 + 아르곤 + TPS'
      : glassGrade === 'lowe'
      ? '26mm 더블로이 + 아르곤가스'
      : '26mm 로이 복층유리';

  const scopeLabel =
    scope === 'all'
      ? '전체 올교체'
      : scope === 'external'
      ? '외부 발코니창 전체'
      : scope === 'internal'
      ? '내부 방창·분합문'
      : '부분 창호 교체';

  const buildingLabel =
    buildingType === 'apartment'
      ? '아파트'
      : buildingType === 'villa'
      ? '빌라·다세대'
      : buildingType === 'house'
      ? '단독·전원주택'
      : '상가·오피스';

  const handleSubmitSurvey = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerPhone || customerPhone.replace(/[^0-9]/g, '').length < 8) {
      setPhoneError('올바른 연락처 번호를 입력해 주세요.');
      return;
    }
    setPhoneError('');
    setSubmitting(true);
    try {
      const created = await createConsultation({
        name: customerName.trim(),
        phone: customerPhone.trim(),
        buildingType: buildingLabel,
        region: address.trim() || '수도권/미기재',
        pyeong: `${pyeong}평`,
        scope: scopeLabel,
        productSpec: `${brandLabel} / ${glassLabel}`,
        estimateRange: `${calculatedEstimate.minAmount.toLocaleString()}만 ~ ${calculatedEstimate.maxAmount.toLocaleString()}만 원`,
        preferredDate,
        message: notes.trim(),
        source: '실시간 셀프견적',
      });
      setReceiptCode(created.receiptCode);
      setNotification(created.notification ?? null);
      setSubmitted(true);
      if (onSuccessSubmit) {
        onSuccessSubmit();
      }
    } catch (err) {
      setPhoneError(err instanceof Error ? err.message : '신청 접수 중 오류가 발생했습니다.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="py-4 bg-transparent">
      <div className="w-full px-4 space-y-4">
        {/* Header */}
        <div className="text-center space-y-1.5 pt-1">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-amber-200 tracking-wider uppercase">
            <Calculator className="w-3.5 h-3.5" />
            1-MINUTE INSTANT ESTIMATOR
          </div>
          <h2 className="text-xl font-extrabold text-white tracking-tight text-balance">
            우리 집 맞춤 창호 실시간 견적기
          </h2>
          <p className="text-xs text-white/85 leading-relaxed">
            평형과 시공 범위를 선택하면 공장 직영 기준의 예상 공사비를 즉시 확인합니다.
          </p>
        </div>

        {submitted ? (
          <div className="bg-white rounded-3xl p-5 shadow-md border border-slate-200 text-center animate-in fade-in zoom-in-95 duration-200">
            <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-xs">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">무료 방문실측 예약이 접수되었습니다!</h3>
            {receiptCode && (
              <div className="mt-3 inline-flex flex-col items-center bg-blue-50 border border-blue-200 rounded-2xl px-5 py-2">
                <span className="text-[11px] font-bold text-slate-500">접수번호</span>
                <span className="font-mono text-sm font-black text-[#004b97]">{receiptCode}</span>
              </div>
            )}
            <p className="mt-3 text-xs text-slate-600 leading-relaxed">
              접수해주신 연락처(<strong className="text-slate-900 font-semibold">{customerPhone}</strong>)로
              JS WINDOW 본사 수석 실측 팀장이 30분 이내에 해피콜을 드립니다.
            </p>

            <div className="mt-5 bg-slate-50 p-4 rounded-2xl border border-slate-200/80 text-left text-xs space-y-2 text-slate-600">
              <div className="flex justify-between gap-2">
                <span className="shrink-0">신청 고객</span>
                <span className="font-semibold text-slate-900 truncate">{customerName || '고객님'}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="shrink-0">건물 · 평형</span>
                <span className="font-semibold text-slate-900">
                  {buildingLabel} {pyeong}평형
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="shrink-0">선택 모델</span>
                <span className="font-semibold text-slate-900 text-right truncate">{brandLabel}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="shrink-0">예상 견적</span>
                <span className="font-bold text-amber-700 tabular-nums">
                  {calculatedEstimate.minAmount.toLocaleString()}만 ~ {calculatedEstimate.maxAmount.toLocaleString()}만원
                </span>
              </div>
            </div>

            <NotificationDispatchCard notification={notification} />

            <div className="mt-5 flex flex-col gap-2.5">
              {onOpenConsultCenter && receiptCode && (
                <button
                  type="button"
                  onClick={() => onOpenConsultCenter('customer', receiptCode)}
                  className="w-full min-h-[44px] px-4 bg-[#004b97] text-white text-xs font-bold rounded-xl hover:bg-[#003d7c] transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Search className="w-3.5 h-3.5" />
                  <span>신청 내역 바로 조회하기</span>
                </button>
              )}
              <button
                onClick={() => setSubmitted(false)}
                className="w-full min-h-[44px] px-4 bg-slate-900 text-white text-xs font-semibold rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
              >
                다른 견적 다시 계산하기
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Step 1: Building Type */}
            <div className="bg-white rounded-2xl p-4 shadow-xs border border-slate-200">
              <span className="text-xs font-bold text-amber-700 block mb-2.5">01. 건물 유형</span>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'apartment', label: '아파트' },
                  { id: 'villa', label: '빌라·다세대' },
                  { id: 'house', label: '단독·전원주택' },
                  { id: 'commercial', label: '상가·오피스' }
                ].map((type) => {
                  const isSelected = buildingType === type.id;
                  return (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setBuildingType(type.id as BuildingType)}
                      className={`min-h-[42px] px-3 text-xs font-semibold rounded-xl border transition-all text-center cursor-pointer whitespace-nowrap ${
                        isSelected
                          ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {type.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Pyeong (Square Footage) */}
            <div className="bg-white rounded-2xl p-4 shadow-xs border border-slate-200">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-bold text-amber-700">02. 전용 평형대 선택</span>
                <span className="text-xs font-bold text-slate-900 tabular-nums">
                  <span className="text-amber-700 font-black text-sm">{pyeong}평</span> ({Math.round(pyeong * 3.3058)}m²)
                </span>
              </div>

              {/* Quick Presets */}
              <div className="grid grid-cols-5 gap-1.5 mb-4">
                {[21, 24, 32, 42, 52].map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPyeong(p)}
                    className={`min-h-[38px] text-xs font-bold rounded-lg border transition-all cursor-pointer tabular-nums ${
                      pyeong === p
                        ? 'bg-amber-600 text-white border-amber-600 shadow-xs'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {p}평
                  </button>
                ))}
              </div>

              {/* Range Slider */}
              <input
                type="range"
                min="15"
                max="70"
                step="1"
                value={pyeong}
                onChange={(e) => setPyeong(Number(e.target.value))}
                className="w-full accent-amber-600 cursor-pointer h-2 bg-slate-200 rounded-lg appearance-none"
              />
              <div className="flex justify-between text-[11px] text-slate-400 mt-1.5">
                <span>15평 이하</span>
                <span>32평 (국민평형)</span>
                <span>70평 이상</span>
              </div>
            </div>

            {/* Step 3: Replacement Scope */}
            <div className="bg-white rounded-2xl p-4 shadow-xs border border-slate-200">
              <span className="text-xs font-bold text-amber-700 block mb-2.5">03. 교체 희망 범위</span>
              <div className="space-y-2">
                {[
                  { id: 'all', label: '전체 올교체 (외창 + 내창 + 분합문)', desc: '단열 및 소음 차단 100% 효과 (최다 선택)' },
                  { id: 'external', label: '외부 발코니창 전체', desc: '외부 찬바람과 결로를 차단하는 핵심 외창' },
                  { id: 'internal', label: '내부 방창 및 거실 분합문', desc: '실내 아늑함과 방음 위주의 내창' },
                  { id: 'partial', label: '부분 창호 교체', desc: '거실 또는 발코니 단독 부분 교체' }
                ].map((item) => {
                  const isSelected = scope === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setScope(item.id as any)}
                      className={`w-full p-3 text-left rounded-xl border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-amber-50/70 border-amber-600/80 ring-1 ring-amber-600/50'
                          : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <span className={`text-xs font-bold block ${isSelected ? 'text-amber-950' : 'text-slate-800'}`}>
                        {item.label}
                      </span>
                      <span className="text-[11px] text-slate-500 mt-0.5 block">{item.desc}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4 & 5: Brand & Glass */}
            <div className="bg-white rounded-2xl p-4 shadow-xs border border-slate-200 space-y-4">
              <div>
                <span className="text-xs font-bold text-amber-700 block mb-2">04. LX Z:IN 뷰프레임 라인업</span>
                <div className="space-y-1.5">
                  {[
                    { id: 'VUE_285', name: '뷰프레임 285S(베젤리스) · 알루미늄 레일' },
                    { id: 'VUE_265', name: '뷰프레임 145S / 265S 프리미엄 발코니창' },
                    { id: 'VUE_250', name: '뷰프레임 140S / 250S 스탠다드 다중챔버' },
                    { id: 'VUE_230WS', name: '뷰프레임 130IS·250IS·270IS / 230WS 분합문' }
                  ].map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setBrand(b.id)}
                      className={`w-full py-2.5 px-3 text-xs font-semibold rounded-lg border text-left flex items-center justify-between gap-2 cursor-pointer ${
                        brand === b.id
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <span className="truncate">{b.name}</span>
                      {brand === b.id && <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100">
                <span className="text-xs font-bold text-amber-700 block mb-2">05. LX글라스 유리 두께 (26~28mm)</span>
                <div className="space-y-1.5">
                  {[
                    { id: 'triple', name: '28mm 슈퍼더블로이 + 아르곤 + TPS', badge: '뷰프레임 최대 두께 · 추천' },
                    { id: 'lowe', name: '26mm 더블로이 + 아르곤가스', badge: '에너지 1등급 표준' },
                    { id: 'standard', name: '26mm 로이 복층유리', badge: '경제형 기본 사양' }
                  ].map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setGlassGrade(g.id as any)}
                      className={`w-full py-2.5 px-3 text-xs font-semibold rounded-lg border text-left flex items-center justify-between gap-2 cursor-pointer ${
                        glassGrade === g.id
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <div className="min-w-0">
                        <span className="block truncate">{g.name}</span>
                        <span className="text-[10px] text-amber-400 font-normal block">{g.badge}</span>
                      </div>
                      {glassGrade === g.id && <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Estimated Price Card */}
            <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white rounded-3xl p-5 shadow-lg border border-slate-700/80">
              <div className="flex items-center justify-between gap-2 text-[11px] text-slate-300 pb-3 border-b border-slate-700">
                <span>공장 직영 1:1 맞춤 견적</span>
                <span className="text-amber-400 font-bold">VAT·철거·시공 포함</span>
              </div>

              <div className="my-4">
                <span className="text-xs text-slate-400 block mb-1">
                  {pyeong}평형 예상 공사 금액
                </span>
                <div className="text-2xl font-black text-amber-400 tracking-tight tabular-nums">
                  {calculatedEstimate.minAmount.toLocaleString()}만 ~ {calculatedEstimate.maxAmount.toLocaleString()}만 원
                </div>
                <div className="mt-2 text-[11px] text-slate-300 flex items-start gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <span>유통 마진 25% 제거 공장 직영 정찰가 (카드 무이자 할부 가능)</span>
                </div>
              </div>

              {/* What's included checklist */}
              <div className="space-y-1.5 text-[11px] text-slate-300 pt-3 border-t border-slate-700/80">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>정품 본사 인증 시험성적서 및 10년 무상보증서</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>살고 있는 집 가구·바닥 100% 안심 보양 작업 무상</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>사다리차 양중 및 기존 노후 폐기물 무상 수거</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>원데이(1일) 당일 완공 보장</span>
                </div>
              </div>
            </div>

            {/* Free On-site Survey Request Form */}
            <div className="bg-white rounded-3xl p-5 shadow-xs border border-slate-200">
              <div className="mb-4">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                  <FileCheck className="w-4 h-4 text-amber-600 shrink-0" />
                  무료 방문실측 &amp; 1:1 확정견적 신청
                </h3>
                <p className="text-[11px] text-slate-500 mt-1">
                  정밀 레이저 실측 후 현장 맞춤 최종 견적서를 당일 무상 제공합니다.
                </p>
              </div>

              <form onSubmit={handleSubmitSurvey} className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    고객 성함 *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="예: 홍길동"
                    className="w-full px-3 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    연락처 *
                  </label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => {
                      setCustomerPhone(e.target.value);
                      setPhoneError('');
                    }}
                    placeholder="예: 010-1234-5678"
                    className="w-full px-3 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-600"
                  />
                  {phoneError && (
                    <span className="text-[11px] text-red-500 mt-0.5 block">{phoneError}</span>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    시공 지역 및 아파트명
                  </label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="예: 서울 송파구 헬리오시티"
                    className="w-full px-3 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    실측 희망 일정
                  </label>
                  <input
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full px-3 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    상담 문의 메모 (선택)
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="예: 살고 있는 집이라 보양이 필요합니다 / 주말 실측 희망"
                    className="w-full px-3 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-600 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full min-h-[46px] py-3 bg-amber-600 hover:bg-amber-500 disabled:opacity-60 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98]"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? '접수 처리 중...' : '무료 방문실측 및 확정견적 신청하기'}</span>
                </button>

                <p className="text-[11px] text-slate-400 text-center">
                  접수 시 담당자(010-5891-7438)로 문자·카카오톡 알림이 전달되며, 개인정보는 상담 목적 외 사용되지 않습니다.
                </p>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
