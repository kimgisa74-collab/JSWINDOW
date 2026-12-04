import React, { useState } from 'react';
import {
  ExternalLink,
  MapPin,
  Phone,
  CheckCircle2,
  X,
  ZoomIn
} from 'lucide-react';
import { COMPANY_INFO } from '../data/mockData';

interface FactoryTourBlogSectionProps {
  onOpenSurveyModal: () => void;
}

const BLOG_POST_URL = 'https://blog.naver.com/stayinydp/224491056387';

export const FactoryTourBlogSection: React.FC<FactoryTourBlogSectionProps> = ({
  onOpenSurveyModal
}) => {
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    alt: string;
  } | null>(null);

  const openLightbox = (src: string, alt: string) => {
    setLightboxImage({ src, alt });
  };

  return (
    <article className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-sm">
      {/* Article Header */}
      <div className="p-4 pb-3 border-b border-slate-100 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <img
              src="/assets/blog-tour/tour-00.png"
              alt="JS WINDOW 로고"
              className="w-8 h-8 rounded-xl object-cover border border-slate-200/80 shrink-0"
            />
            <div className="min-w-0">
              <div className="text-[11px] font-black text-[#004b97] uppercase tracking-wider">
                FACTORY TOUR
              </div>
              <div className="text-[11px] text-slate-500 truncate">
                JS WINDOW 화성 직영공장 공개
              </div>
            </div>
          </div>
          <a
            href={BLOG_POST_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-[11px] font-bold text-slate-700 transition-colors"
          >
            <span>블로그 원문</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        <h3 className="text-[17px] font-extrabold text-slate-900 leading-snug tracking-tight text-balance">
          고품질에 가성비 끝판왕! LX창과 유리 직접 제작, JS윈도우 투어
        </h3>
      </div>

      {/* Article Body */}
      <div className="p-4 space-y-5 text-[13px] text-slate-700 leading-relaxed">
        {/* Intro Hero & Quote */}
        <div className="space-y-3">
          <button
            type="button"
            onClick={() =>
              openLightbox(
                '/assets/blog-tour/tour-01.jpg',
                'LX하우시스 창호 JS윈도우 직영공장 외관'
              )
            }
            className="relative block w-full rounded-2xl overflow-hidden bg-slate-100 group cursor-pointer"
          >
            <img
              src="/assets/blog-tour/tour-01.jpg"
              alt="LX하우시스 창호 JS윈도우 직영공장 외관"
              loading="lazy"
              className="w-full aspect-[4/3] object-cover object-top"
            />
            <span className="absolute bottom-2 right-2 w-7 h-7 rounded-full bg-slate-900/60 text-white flex items-center justify-center">
              <ZoomIn className="w-3.5 h-3.5" />
            </span>
          </button>

          <blockquote className="rounded-2xl bg-slate-50 border-l-4 border-[#004b97] px-3.5 py-3 text-slate-900 font-bold text-[13px] leading-snug">
            &ldquo;안녕하세요, 고품질에 가성비 끝판왕 JS WINDOW(JS윈도우)입니다.&rdquo;
          </blockquote>

          <button
            type="button"
            onClick={() =>
              openLightbox(
                '/assets/blog-tour/tour-02.png',
                'LX창·유리 일괄 제조 공장 보유 제이에스윈도우 특장점'
              )
            }
            className="block w-full rounded-2xl overflow-hidden border border-slate-200/80 cursor-pointer"
          >
            <img
              src="/assets/blog-tour/tour-02.png"
              alt="LX창·유리 일괄 제조 공장 보유 제이에스윈도우 특장점"
              loading="lazy"
              className="w-full h-auto block"
            />
          </button>

          <div className="space-y-2.5 text-slate-700">
            <p>
              창호 교체를 알아보다 보면 흔히 겪는 문제가 있습니다. 창틀(샷시) 만드는 공장과 유리 만드는 공장이 따로 놀다 보니 납기가 지연되거나, 중간 유통 마진이 붙어 가격이 올라가고, 혹시라도 규격 오차가 생기면 책임 소재가 불분명해지는 경우입니다.
            </p>
            <p>
              <strong className="text-slate-900">JS윈도우는 이러한 비효율을 완전히 없앴습니다.</strong>{' '}
              복층유리 제조부터 LX창호 직접 제작까지 한 공간에서 끝내는{' '}
              <strong className="text-[#004b97]">
                &lsquo;창호·유리 원스톱(One-Stop) 일괄 생산라인&rsquo;
              </strong>
              을 구축하고 있기 때문입니다.
            </p>
            <p>
              오늘은 JS윈도우의 높은 생산성과 완벽한 단열 품질이 어디서 나오는지, 실제 공장 내부 공정별 모습을 투명하게 공개해 드립니다.
            </p>
          </div>
        </div>

        {/* Section 1 */}
        <section className="pt-4 border-t border-slate-100 space-y-3">
          <div className="flex items-start gap-2">
            <span className="shrink-0 w-6 h-6 rounded-lg bg-[#004b97] text-white text-xs font-black flex items-center justify-center mt-0.5 tabular-nums">
              1
            </span>
            <h4 className="text-[15px] font-extrabold text-slate-900 leading-snug">
              창호·유리 원스톱 라인: 압도적인 생산성과 정확한 납기
            </h4>
          </div>

          <button
            type="button"
            onClick={() =>
              openLightbox(
                '/assets/blog-tour/tour-03.jpg',
                '다양한 두께와 기능성 원판 유리 상시 대량 보유'
              )
            }
            className="block w-full rounded-2xl overflow-hidden bg-slate-100 cursor-pointer"
          >
            <img
              src="/assets/blog-tour/tour-03.jpg"
              alt="다양한 두께와 기능성 원판 유리 상시 대량 보유"
              loading="lazy"
              className="w-full h-auto object-cover"
            />
          </button>
          <p>
            JS윈도우의 복층유리 라인은 다양한 두께와 기능성(로이유리 등) 원판 유리를 상시 대량 보유하는 것에서 시작합니다. 주문이 들어오면 외부 발주를 기다릴 필요 없이 즉시 재단 및 가공에 돌입합니다.
          </p>

          <button
            type="button"
            onClick={() =>
              openLightbox(
                '/assets/blog-tour/tour-04.jpg',
                '전용 진공 리프터를 통한 자동화 라인 투입'
              )
            }
            className="block w-full rounded-2xl overflow-hidden bg-slate-100 cursor-pointer"
          >
            <img
              src="/assets/blog-tour/tour-04.jpg"
              alt="전용 진공 리프터를 통한 자동화 라인 투입"
              loading="lazy"
              className="w-full h-auto object-cover"
            />
          </button>
          <p>
            대형 유리는 전용 진공 리프터를 통해 안전하고 신속하게 자동화 라인으로 투입됩니다. 작업자의 피로도를 줄이고 유리 파손 위험을 최소화해 균일한 생산 속도를 유지합니다.
          </p>

          <button
            type="button"
            onClick={() =>
              openLightbox(
                '/assets/blog-tour/tour-05.jpg',
                '고압 세척과 건조 공정 자동화 라인'
              )
            }
            className="block w-full rounded-2xl overflow-hidden bg-slate-100 cursor-pointer"
          >
            <img
              src="/assets/blog-tour/tour-05.jpg"
              alt="고압 세척과 건조 공정 자동화 라인"
              loading="lazy"
              className="w-full aspect-[4/3] object-cover"
            />
          </button>
          <p>
            투입된 유리는 고압 세척과 건조 공정을 거쳐 미세한 먼지 하나 없이 깨끗한 상태로 다음 공정으로 넘어갑니다.
          </p>
        </section>

        {/* Section 2 */}
        <section className="pt-4 border-t border-slate-100 space-y-3">
          <div className="flex items-start gap-2">
            <span className="shrink-0 w-6 h-6 rounded-lg bg-[#004b97] text-white text-xs font-black flex items-center justify-center mt-0.5 tabular-nums">
              2
            </span>
            <h4 className="text-[15px] font-extrabold text-slate-900 leading-snug">
              간봉기 자동화 라인: 결로와 단열을 잡는 정밀 기술
            </h4>
          </div>

          <p>
            복층유리의 수명과 단열 성능을 결정짓는 핵심은 유리와 유리 사이를 잡아주는 간봉(Spacer)과 실링(Sealing) 공정입니다. 수작업으로 진행할 경우 코너 부위의 미세한 틈으로 습기가 차거나 단열재가 손실될 우려가 있습니다.
          </p>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() =>
                openLightbox(
                  '/assets/blog-tour/tour-06.jpg',
                  '최신 간봉기 자동화 라인 공정 1'
                )
              }
              className="block w-full rounded-2xl overflow-hidden bg-slate-100 cursor-pointer"
            >
              <img
                src="/assets/blog-tour/tour-06.jpg"
                alt="최신 간봉기 자동화 라인 공정 1"
                loading="lazy"
                className="w-full aspect-[3/4] object-cover"
              />
            </button>
            <button
              type="button"
              onClick={() =>
                openLightbox(
                  '/assets/blog-tour/tour-07.jpg',
                  '자동 실링 설비 공정 2'
                )
              }
              className="block w-full rounded-2xl overflow-hidden bg-slate-100 cursor-pointer"
            >
              <img
                src="/assets/blog-tour/tour-07.jpg"
                alt="자동 실링 설비 공정 2"
                loading="lazy"
                className="w-full aspect-[3/4] object-cover"
              />
            </button>
          </div>

          <p className="font-semibold text-slate-900">
            JS윈도우는 최신 간봉기 자동화 라인 및 자동 실링 설비를 도입해 운영하고 있습니다.
          </p>

          <ul className="space-y-2 bg-slate-50 rounded-2xl p-3.5 text-xs">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#004b97] shrink-0 mt-0.5" />
              <span>
                <strong className="text-slate-900">정밀한 코너 마감:</strong> 자동화 설비가 오차 없이 간봉을 부착하고 밀봉하여 공기층의 기밀성을 극대화합니다.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#004b97] shrink-0 mt-0.5" />
              <span>
                <strong className="text-slate-900">일관된 고품질:</strong> 작업자의 숙련도에 따라 품질이 들쭉날쭉하지 않고, 모든 유리가 동일한 최상급 단열·결로 방지 성능을 유지합니다.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#004b97] shrink-0 mt-0.5" />
              <span>
                <strong className="text-slate-900">생산성 극대화:</strong> 수작업 대비 압도적인 속도로 복층유리를 생산해 대량 물량이나 급한 현장 납기에도 유연하게 대응합니다.
              </span>
            </li>
          </ul>
        </section>

        {/* Section 3 */}
        <section className="pt-4 border-t border-slate-100 space-y-3">
          <div className="flex items-start gap-2">
            <span className="shrink-0 w-6 h-6 rounded-lg bg-[#004b97] text-white text-xs font-black flex items-center justify-center mt-0.5 tabular-nums">
              3
            </span>
            <h4 className="text-[15px] font-extrabold text-slate-900 leading-snug">
              LX창 직접 제작: 정품 자재와 체계적인 자체 조립 공정
            </h4>
          </div>

          <p>
            유리만 잘 만든다고 좋은 창호가 완성되지 않습니다. JS윈도우는 유리 생산라인 바로 옆에서 LX하우시스 정품 자재를 사용한 창호(샷시)를 직접 제작합니다.
          </p>

          <div className="space-y-2">
            <button
              type="button"
              onClick={() =>
                openLightbox(
                  '/assets/blog-tour/tour-08.jpg',
                  '대형 오버헤드 크레인과 전용 절단·용접 설비 라인'
                )
              }
              className="block w-full rounded-2xl overflow-hidden bg-slate-100 cursor-pointer"
            >
              <img
                src="/assets/blog-tour/tour-08.jpg"
                alt="대형 오버헤드 크레인과 전용 절단·용접 설비 라인"
                loading="lazy"
                className="w-full h-auto object-cover"
              />
            </button>
            <button
              type="button"
              onClick={() =>
                openLightbox(
                  '/assets/blog-tour/tour-09.jpg',
                  '특수 규격 창호 정밀 가공 라인'
                )
              }
              className="block w-full rounded-2xl overflow-hidden bg-slate-100 cursor-pointer"
            >
              <img
                src="/assets/blog-tour/tour-09.jpg"
                alt="특수 규격 창호 정밀 가공 라인"
                loading="lazy"
                className="w-full h-auto object-cover"
              />
            </button>
          </div>

          <p>
            넓고 쾌적한 공장 내부에서 대형 오버헤드 크레인과 전용 절단·용접 설비를 활용해 대형 창호부터 특수 규격 창호까지 정밀하게 가공합니다.
          </p>

          <button
            type="button"
            onClick={() =>
              openLightbox(
                '/assets/blog-tour/tour-10.jpg',
                'LX하우시스 정품 창호용 부품 및 조립·검수 작업대'
              )
            }
            className="block w-full rounded-2xl overflow-hidden bg-slate-100 cursor-pointer"
          >
            <img
              src="/assets/blog-tour/tour-10.jpg"
              alt="LX하우시스 정품 창호용 부품 및 조립·검수 작업대"
              loading="lazy"
              className="w-full h-auto object-cover"
            />
          </button>

          <p>
            작업대 곳곳에 쌓여 있는 LX하우시스 정품 창호용 부품들이 보이시나요? 보이지 않는 하드웨어와 부자재 하나까지 정품만을 고집하며, 숙련된 기술진이 직접 조립하고 검수합니다.
          </p>
        </section>

        {/* Section 4 */}
        <section className="pt-4 border-t border-slate-100 space-y-3">
          <div className="flex items-start gap-2">
            <span className="shrink-0 w-6 h-6 rounded-lg bg-[#004b97] text-white text-xs font-black flex items-center justify-center mt-0.5 tabular-nums">
              4
            </span>
            <h4 className="text-[15px] font-extrabold text-slate-900 leading-snug">
              창호와 유리의 완벽한 결합, 그리고 출고
            </h4>
          </div>

          <button
            type="button"
            onClick={() =>
              openLightbox(
                '/assets/blog-tour/tour-11.jpg',
                '고단열 복층유리와 LX창호 결합 및 출고 대기 현장'
              )
            }
            className="block w-full rounded-2xl overflow-hidden bg-slate-100 cursor-pointer"
          >
            <img
              src="/assets/blog-tour/tour-11.jpg"
              alt="고단열 복층유리와 LX창호 결합 및 출고 대기 현장"
              loading="lazy"
              className="w-full h-auto object-cover"
            />
          </button>

          <p>
            자동화 라인에서 갓 나온 고단열 복층유리와 바로 옆 라인에서 정밀하게 제작된 LX창호가 한자리에서 만나 완벽하게 결합됩니다.
          </p>

          <ul className="space-y-2 bg-slate-50 rounded-2xl p-3.5 text-xs">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                <strong className="text-slate-900">중간 유통 마진 제로:</strong> 유리 공장+샷시 공장을 하나로 통합해 불필요한 물류비와 마진을 없앴습니다.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                <strong className="text-slate-900">신속하고 정확한 납기:</strong> 자체 일괄 생산으로 현장 일정에 맞춘 정확한 출고가 가능합니다.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                <strong className="text-slate-900">확실한 품질 책임:</strong> 유리와 창틀 모두 JS윈도우가 직접 만들고 검수하므로 하자 발생률이 현저히 낮고 사후 관리가 확실합니다.
              </span>
            </li>
          </ul>
        </section>

        {/* Process Summary Diagram */}
        <section className="pt-4 border-t border-slate-100 space-y-3">
          <div className="text-xs font-black text-[#004b97] tracking-wide">
            [ 공정 요약 ]
          </div>

          <button
            type="button"
            onClick={() =>
              openLightbox(
                '/assets/blog-tour/tour-12.png',
                'JS WINDOW 창호·유리 원스톱 일괄 생산 프로세스 요약도'
              )
            }
            className="relative block w-full rounded-2xl overflow-hidden border border-slate-200/80 cursor-pointer"
          >
            <img
              src="/assets/blog-tour/tour-12.png"
              alt="JS WINDOW 창호·유리 원스톱 일괄 생산 프로세스 요약도"
              loading="lazy"
              className="w-full h-auto block"
            />
            <span className="absolute bottom-2 right-2 px-2 py-1 rounded-lg bg-slate-900/70 text-white text-[10px] font-bold flex items-center gap-1">
              <ZoomIn className="w-3 h-3" />
              크게 보기
            </span>
          </button>

          <div className="space-y-2 text-slate-700">
            <p className="font-bold text-slate-900">
              고품질의 가성비 끝판왕, JS WINDOW.
            </p>
            <p>
              직접 생산하기 때문에 자신 있게 보여드릴 수 있고, 중간 거품이 없기 때문에 합리적인 가격으로 제안해 드릴 수 있습니다. 창호 교체 견적이나 대량 시공·납품 문의가 필요하시다면 언제든 JS윈도우로 편하게 연락해 주세요!
            </p>
          </div>

          <a
            href={`tel:${COMPANY_INFO.mobilePhone}`}
            className="block w-full rounded-2xl overflow-hidden border border-slate-200/80"
          >
            <img
              src="/assets/blog-tour/tour-13.png"
              alt="고품질의 가성비 끝판왕 JS WINDOW 창호·유리 원스톱 일괄 생산 대표전화 010-5891-7438"
              loading="lazy"
              className="w-full h-auto block"
            />
          </a>

          {/* Factory Location Info */}
          <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-3.5 space-y-1.5 text-xs">
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#004b97] shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <div className="font-bold text-slate-900">
                  공장 위치: 경기도 화성시 마도면 마도서길 127번길 20-17
                </div>
                <div className="text-slate-600">
                  수도권(서울/인천/경기남동부) 전체 공급
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              type="button"
              onClick={onOpenSurveyModal}
              className="min-h-[44px] px-3 bg-[#004b97] hover:bg-[#003d7c] text-white text-xs font-bold rounded-xl transition-all active:scale-[0.98] cursor-pointer"
            >
              무료 방문실측 예약
            </button>
            <a
              href={`tel:${COMPANY_INFO.mobilePhone}`}
              className="min-h-[44px] px-3 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition-all active:scale-[0.98] flex items-center justify-center gap-1.5 tabular-nums"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>전화 상담</span>
            </a>
          </div>
        </section>
      </div>

      {/* Tap-to-Zoom Lightbox Modal */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxImage(null)}
            aria-label="이미지 닫기"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div
            className="max-w-full max-h-[85vh] flex flex-col items-center gap-2"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightboxImage.src}
              alt={lightboxImage.alt}
              className="max-w-full max-h-[80vh] object-contain rounded-xl"
            />
            <p className="text-xs text-slate-200 text-center px-2">
              {lightboxImage.alt}
            </p>
          </div>
        </div>
      )}
    </article>
  );
};
