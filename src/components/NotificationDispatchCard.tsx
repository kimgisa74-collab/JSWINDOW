import React, { useState } from 'react';
import { BellRing, MessageSquare, MessageCircle, Copy, Check, ChevronDown, ChevronUp } from 'lucide-react';
import { NotificationDeliverySummary } from '../types';

interface NotificationDispatchCardProps {
  notification?: NotificationDeliverySummary | null;
}

export const NotificationDispatchCard: React.FC<NotificationDispatchCardProps> = ({
  notification
}) => {
  const [copied, setCopied] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  if (!notification) return null;

  const safeRecipientDigits = notification.recipientRaw.replace(/[^0-9]/g, '');
  const smsHref = `sms:${safeRecipientDigits}?body=${encodeURIComponent(
    notification.formattedMessage
  )}`;

  const handleCopyForKakao = async () => {
    try {
      await navigator.clipboard.writeText(notification.formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setShowPreview(true);
    }
  };

  const autoDelivered =
    notification.smsStatus === 'sent' || notification.kakaoStatus === 'sent';

  return (
    <div className="mt-4 p-3.5 bg-amber-50/80 border border-amber-200/80 rounded-2xl text-left space-y-2.5">
      <div className="flex items-start gap-2">
        <BellRing className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
        <div className="min-w-0 flex-1">
          <p className="text-xs font-extrabold text-slate-900">
            담당자({notification.recipient}) 문자·카카오톡 알림 연동
          </p>
          <p className="text-[11px] text-slate-600 leading-relaxed mt-0.5">
            {autoDelivered
              ? `접수하신 문의 내용이 ${notification.recipient}로 자동 발송되었습니다. 필요 시 아래 버튼으로 바로 다시 전달할 수 있습니다.`
              : `접수 내용이 ${notification.recipient}로 전달되도록 정리되었습니다. 아래 버튼으로 문자나 카카오톡에 바로 전송하실 수 있습니다.`}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <a
          href={smsHref}
          className="min-h-[40px] px-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-[11px] font-bold transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap"
        >
          <MessageSquare className="w-3.5 h-3.5 shrink-0" />
          <span>문자로 바로 보내기</span>
        </a>
        <button
          type="button"
          onClick={handleCopyForKakao}
          className="min-h-[40px] px-2.5 bg-[#FEE500] hover:bg-[#f5dc00] text-slate-900 rounded-xl text-[11px] font-extrabold transition-colors flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 shrink-0 text-emerald-700" />
              <span>카톡 내용 복사됨</span>
            </>
          ) : (
            <>
              <MessageCircle className="w-3.5 h-3.5 shrink-0" />
              <span>카톡 전달용 복사</span>
            </>
          )}
        </button>
      </div>

      {copied && (
        <p className="text-[11px] font-semibold text-emerald-700 flex items-center gap-1">
          <Copy className="w-3 h-3 shrink-0" />
          <span>카카오톡({notification.recipient}) 대화창에 붙여넣어 보내실 수 있습니다.</span>
        </p>
      )}

      <div className="pt-1 border-t border-amber-200/70">
        <button
          type="button"
          onClick={() => setShowPreview((prev) => !prev)}
          className="w-full flex items-center justify-between text-[11px] font-bold text-slate-600 hover:text-slate-900 py-1 cursor-pointer"
        >
          <span>전달되는 접수 내용 확인</span>
          {showPreview ? (
            <ChevronUp className="w-3.5 h-3.5" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5" />
          )}
        </button>
        {showPreview && (
          <pre className="mt-1.5 p-2.5 bg-white border border-amber-200/70 rounded-xl text-[11px] text-slate-700 whitespace-pre-wrap break-words font-sans leading-relaxed select-all">
            {notification.formattedMessage}
          </pre>
        )}
      </div>
    </div>
  );
};
