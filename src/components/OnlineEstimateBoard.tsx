import React, { useState } from 'react';
import { ESTIMATE_POSTS } from '../data/mockData';
import { EstimatePost, MainNavId, NotificationDeliverySummary } from '../types';
import { createConsultation } from '../services/consultationApi';
import { NotificationDispatchCard } from './NotificationDispatchCard';
import {
  FileText,
  Lock,
  Search,
  CheckCircle2,
  ShieldCheck,
  Send,
  MessageSquare,
  X,
  Phone,
  ClipboardList
} from 'lucide-react';

interface OnlineEstimateBoardProps {
  onOpenSurveyModal: () => void;
  onOpenConsultCenter?: (tab: 'admin' | 'customer', receiptCode?: string) => void;
  setActiveNav: (nav: MainNavId) => void;
}

export const OnlineEstimateBoard: React.FC<OnlineEstimateBoardProps> = ({
  onOpenSurveyModal,
  onOpenConsultCenter,
  setActiveNav
}) => {
  const [posts, setPosts] = useState<EstimatePost[]>(ESTIMATE_POSTS);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [selectedPost, setSelectedPost] = useState<EstimatePost | null>(null);
  const [showWriteModal, setShowWriteModal] = useState(false);

  // Form states
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [pyeong, setPyeong] = useState(32);
  const [buildingType, setBuildingType] = useState('아파트');
  const [scope, setScope] = useState('전체 올교체');
  const [content, setContent] = useState('');
  const [isSecret, setIsSecret] = useState(true);
  const [formSuccess, setFormSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [receiptCode, setReceiptCode] = useState('');
  const [notification, setNotification] = useState<NotificationDeliverySummary | null>(null);

  const filteredPosts = posts.filter((p) => {
    if (!searchKeyword.trim()) return true;
    const q = searchKeyword.toLowerCase();
    return (
      p.title.toLowerCase().includes(q) ||
      p.location.toLowerCase().includes(q) ||
      p.author.toLowerCase().includes(q)
    );
  });

  const handlePostSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !phone.trim()) return;
    if (phone.replace(/[^0-9]/g, '').length < 8) {
      setSubmitError('정확한 연락처 번호를 입력해 주세요.');
      return;
    }

    setSubmitError('');
    setSubmitting(true);

    try {
      const created = await createConsultation({
        name: author.trim() || '온라인 견적 고객',
        phone: phone.trim(),
        buildingType,
        region: location.trim() || '서울/수도권',
        pyeong: `${Number(pyeong) || 32}평`,
        scope,
        message: `[${title.trim()}]\n${content.trim()}`,
        source: '온라인 견적문의',
      });
      setReceiptCode(created.receiptCode);
      setNotification(created.notification ?? null);

      const newPost: EstimatePost = {
        id: `post-${Date.now()}`,
        title: title.trim(),
        author: author ? `${author.slice(0, 1)}*${author.slice(-1)}` : '고객님',
        location: location || '서울/수도권',
        pyeong: Number(pyeong) || 32,
        buildingType,
        date: new Date().toISOString().split('T')[0],
        status: '상담접수',
        scope,
        phoneMasked: `${phone.slice(0, 3)}-****-${phone.slice(-4)}`,
        content,
        adminReply: '접수 확인 중입니다. 담당 창호 견적 팀장이 30분 이내에 유선으로 상세 견적 안내를 드리겠습니다.',
        isSecret
      };

      setPosts([newPost, ...posts]);
      setFormSuccess(true);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : '접수 처리 중 오류가 발생했습니다.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setTitle('');
    setAuthor('');
    setPhone('');
    setLocation('');
    setPyeong(32);
    setContent('');
    setSubmitError('');
    setReceiptCode('');
    setNotification(null);
    setFormSuccess(false);
    setShowWriteModal(false);
  };

  return (
    <div className="py-4 bg-transparent">
      <div className="w-full px-4 space-y-4">
        {/* Header */}
        <div className="text-center space-y-1.5 pt-1">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-amber-200 tracking-wider uppercase">
            JS WINDOW ONLINE ESTIMATE BOARD
          </div>
          <h2 className="text-xl font-extrabold text-white tracking-tight text-balance">
            온라인 견적문의 게시판
          </h2>
          <p className="text-xs text-white/85 leading-relaxed">
            도면 및 평형별 시공 범위를 남겨주시면 LX 정품 기준의 공장 직영 견적서를 안내해 드립니다.
          </p>
        </div>

        {/* Board Search & Write Action Bar */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs space-y-3">
          {/* Search Box */}
          <div className="relative w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              placeholder="단지명, 지역명, 작성자 검색..."
              className="w-full pl-9 pr-3 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#004b97]"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setShowWriteModal(true)}
              className="min-h-[42px] px-3 bg-[#004b97] hover:bg-[#003d7c] text-white rounded-xl text-xs font-bold shadow-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>견적문의 글쓰기</span>
            </button>
            <button
              onClick={onOpenSurveyModal}
              className="min-h-[42px] px-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap"
            >
              무료실측 신청
            </button>
          </div>
          <p className="text-[11px] text-slate-500 text-center">
            접수 시 담당자(<span className="font-bold text-slate-700 tabular-nums">010-5891-7438</span>)로 문자·카카오톡 알림 및 내용이 전달됩니다.
          </p>

          {onOpenConsultCenter && (
            <button
              type="button"
              onClick={() => onOpenConsultCenter('customer')}
              className="w-full min-h-[40px] px-3 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <ClipboardList className="w-3.5 h-3.5 text-[#004b97]" />
              <span>내 상담신청 진행 조회</span>
            </button>
          )}
        </div>

        {/* Mobile Card List of Estimate Posts */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs divide-y divide-slate-100">
          {filteredPosts.map((post) => (
            <button
              key={post.id}
              type="button"
              onClick={() => setSelectedPost(post)}
              className="w-full px-4 py-3.5 text-left hover:bg-slate-50/80 active:bg-slate-100 transition-colors cursor-pointer group space-y-1.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-1.5 min-w-0 flex-1">
                  {post.isSecret && (
                    <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                  )}
                  <h4 className="text-xs font-bold text-slate-900 group-hover:text-[#004b97] transition-colors line-clamp-1">
                    {post.title}
                  </h4>
                </div>
                <span
                  className={`shrink-0 text-[11px] font-bold whitespace-nowrap ${
                    post.status === '견적완료'
                      ? 'text-[#004b97]'
                      : post.status === '실측예약'
                      ? 'text-emerald-700'
                      : post.status === '시공확정'
                      ? 'text-amber-700'
                      : 'text-slate-600'
                  }`}
                >
                  {post.status}
                </span>
              </div>
              <div className="text-[11px] text-slate-500 truncate">
                {post.location} · {post.buildingType} {post.pyeong}평형 · {post.scope}
              </div>
              <div className="flex items-center justify-between text-[11px] text-slate-400 tabular-nums">
                <span>작성자 {post.author}</span>
                <span>{post.date}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Board Notice Box */}
        <div className="p-4 bg-blue-50/60 rounded-2xl border border-blue-200/60 flex items-start gap-3 text-xs text-blue-900">
          <ShieldCheck className="w-5 h-5 text-[#004b97] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="font-bold block">개인정보 보호 및 실시간 답변 안내</span>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              온라인 견적문의 게시판은 개인정보 보호를 위해 기본 비밀글로 처리되며, 등록 시 본사 엔지니어가 30분 이내 상세 견적을 안내합니다.
            </p>
          </div>
        </div>
      </div>

      {/* Detail Post View Modal */}
      {selectedPost && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-150"
          onClick={() => setSelectedPost(null)}
        >
          <div
            className="bg-white rounded-t-3xl max-w-[430px] w-full max-h-[88vh] overflow-y-auto shadow-2xl border-t border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white/95 backdrop-blur-md px-4 py-3.5 border-b border-slate-200 flex items-center justify-between z-10">
              <div className="flex items-center gap-2 text-xs">
                <span className="font-bold text-[#004b97]">{selectedPost.status}</span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span className="text-slate-500 font-mono tabular-nums">{selectedPost.date}</span>
              </div>
              <button
                onClick={() => setSelectedPost(null)}
                className="min-h-[40px] min-w-[40px] -mr-1.5 flex items-center justify-center text-slate-400 hover:text-slate-800 rounded-xl hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 space-y-4 pb-6">
              <div>
                <h3 className="text-sm font-bold text-slate-900 leading-snug">
                  {selectedPost.title}
                </h3>
                <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-slate-500 pt-2 border-t border-slate-100">
                  <span>작성자 <strong className="text-slate-800">{selectedPost.author}</strong></span>
                  <span>위치 <strong className="text-slate-800">{selectedPost.location}</strong></span>
                  <span>평형 <strong className="text-slate-800">{selectedPost.pyeong}평</strong></span>
                  <span>범위 <strong className="text-slate-800">{selectedPost.scope}</strong></span>
                </div>
              </div>

              {/* Inquiry Content */}
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 text-xs text-slate-700 leading-relaxed whitespace-pre-line">
                {selectedPost.content}
              </div>

              {/* Admin Official Reply */}
              {selectedPost.adminReply && (
                <div className="p-3.5 bg-blue-50/70 rounded-xl border border-blue-200/70 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#004b97]">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>JS WINDOW 본사 견적팀 공식 답변</span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {selectedPost.adminReply}
                  </p>
                </div>
              )}

              <div className="pt-1 flex gap-2">
                <button
                  onClick={() => setSelectedPost(null)}
                  className="min-h-[44px] px-4 text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl cursor-pointer"
                >
                  닫기
                </button>
                <button
                  onClick={() => {
                    setSelectedPost(null);
                    onOpenSurveyModal();
                  }}
                  className="flex-1 min-h-[44px] px-4 bg-[#004b97] hover:bg-blue-800 text-white text-xs font-bold rounded-xl shadow-sm cursor-pointer"
                >
                  무료 방문실측 예약하기
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Write New Post Modal */}
      {showWriteModal && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-150"
          onClick={resetForm}
        >
          <div
            className="bg-white rounded-t-3xl max-w-[430px] w-full max-h-[90vh] overflow-y-auto shadow-2xl border-t border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-[#004b97] text-white px-4 py-3.5 flex items-center justify-between z-10">
              <div>
                <h3 className="text-sm font-bold">온라인 견적의뢰 작성</h3>
                <span className="text-[11px] text-sky-200">
                  직영 공장 맞춤 정밀 견적서를 30분 이내에 제공합니다.
                </span>
              </div>
              <button onClick={resetForm} className="min-h-[40px] min-w-[40px] -mr-1.5 flex items-center justify-center text-sky-200 hover:text-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 pb-6">
              {formSuccess ? (
                <div className="py-5 text-center space-y-3.5 animate-in fade-in">
                  <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-base font-bold text-slate-900">
                    견적문의가 정상적으로 등록되었습니다!
                  </h4>
                  {receiptCode && (
                    <div className="inline-flex flex-col items-center bg-blue-50 border border-blue-200 rounded-2xl px-5 py-2">
                      <span className="text-[11px] font-bold text-slate-500">접수번호</span>
                      <span className="font-mono text-sm font-black text-[#004b97]">{receiptCode}</span>
                    </div>
                  )}
                  <p className="text-xs text-slate-600 leading-relaxed">
                    입력해주신 연락처로 담당 견적 마스터가 30분 이내에 유선으로 연락드리겠습니다.
                  </p>
                  <NotificationDispatchCard notification={notification} />
                  <button
                    onClick={resetForm}
                    className="w-full min-h-[44px] bg-[#004b97] text-white text-xs font-bold rounded-xl cursor-pointer"
                  >
                    목록으로 돌아가기
                  </button>
                </div>
              ) : (
                <form onSubmit={handlePostSubmit} className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      문의 제목 *
                    </label>
                    <input
                      type="text"
                      required
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="예: 시흥 정왕동 32평 발코니 이중창 견적 문의"
                      className="w-full px-3 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#004b97]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        고객 성함 *
                      </label>
                      <input
                        type="text"
                        required
                        value={author}
                        onChange={(e) => setAuthor(e.target.value)}
                        placeholder="예: 홍길동"
                        className="w-full px-3 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#004b97]"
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
                        placeholder="예: 010-1234-5678"
                        className="w-full px-3 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#004b97]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      시공 지역
                    </label>
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="예: 시흥시 배곧동"
                      className="w-full px-3 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#004b97]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        건물 유형
                      </label>
                      <select
                        value={buildingType}
                        onChange={(e) => setBuildingType(e.target.value)}
                        className="w-full px-2.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:outline-none"
                      >
                        <option value="아파트">아파트</option>
                        <option value="빌라/다세대">빌라/다세대</option>
                        <option value="단독주택">단독주택</option>
                        <option value="상가/오피스">상가/오피스</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        평형대
                      </label>
                      <input
                        type="number"
                        value={pyeong}
                        onChange={(e) => setPyeong(Number(e.target.value))}
                        className="w-full px-3 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none tabular-nums"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      교체 희망 범위
                    </label>
                    <select
                      value={scope}
                      onChange={(e) => setScope(e.target.value)}
                      className="w-full px-3 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:outline-none"
                    >
                      <option value="전체 올교체 (외창 + 내창 + 터닝도어)">전체 올교체 (외창 + 내창 + 터닝도어)</option>
                      <option value="외부 발코니창 전체">외부 발코니창 전체</option>
                      <option value="내부 방창 전체">내부 방창 전체</option>
                      <option value="부분 창호 교체">부분 창호 교체</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      문의 내용
                    </label>
                    <textarea
                      rows={3}
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      placeholder="예: 확장형 아파트인데 외풍이 심해 교체 희망합니다."
                      className="w-full px-3 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#004b97] resize-none"
                    />
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="checkbox"
                      id="secretCheck"
                      checked={isSecret}
                      onChange={(e) => setIsSecret(e.target.checked)}
                      className="accent-[#004b97]"
                    />
                    <label htmlFor="secretCheck" className="text-[11px] text-slate-600 flex items-center gap-1 cursor-pointer">
                      <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      비밀글로 등록 (개인정보 자동 비공개 보호)
                    </label>
                  </div>

                  {submitError && (
                    <p className="text-[11px] font-semibold text-red-600">{submitError}</p>
                  )}

                  <div className="pt-1 space-y-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full min-h-[46px] py-3 bg-[#004b97] hover:bg-[#003d7c] disabled:opacity-60 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>{submitting ? '접수 및 알림 전송 중...' : '견적문의 접수하기'}</span>
                    </button>
                    <p className="text-[11px] text-slate-500 text-center">
                      접수 즉시 담당자(010-5891-7438)로 문자·카카오톡 알림이 전달됩니다.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
