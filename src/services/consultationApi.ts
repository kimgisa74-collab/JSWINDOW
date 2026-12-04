import {
  ConsultationRecord,
  ConsultationSource,
  ConsultationStats,
  ConsultationStatus,
  NotificationDeliverySummary,
  PublicConsultationItem
} from '../types';

const RECENT_RECEIPTS_KEY = 'jswindow_recent_receipts_v1';
const ADMIN_TOKEN_KEY = 'jswindow_admin_session_token_v1';

export interface RecentReceiptSummary {
  receiptCode: string;
  name: string;
  source: ConsultationSource;
  createdAt: string;
}

export interface CreateConsultationInput {
  name: string;
  phone: string;
  buildingType?: string;
  region?: string;
  pyeong?: string;
  scope?: string;
  productSpec?: string;
  estimateRange?: string;
  preferredDate?: string;
  message?: string;
  source: ConsultationSource;
}

export function getRecentReceipts(): RecentReceiptSummary[] {
  try {
    const raw = localStorage.getItem(RECENT_RECEIPTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, 8) : [];
  } catch {
    return [];
  }
}

export function saveRecentReceipt(item: RecentReceiptSummary) {
  try {
    const prev = getRecentReceipts().filter((r) => r.receiptCode !== item.receiptCode);
    const next = [item, ...prev].slice(0, 8);
    localStorage.setItem(RECENT_RECEIPTS_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
}

export function getStoredAdminToken(): string | null {
  try {
    return sessionStorage.getItem(ADMIN_TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setStoredAdminToken(token: string | null) {
  try {
    if (token) {
      sessionStorage.setItem(ADMIN_TOKEN_KEY, token);
    } else {
      sessionStorage.removeItem(ADMIN_TOKEN_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

async function parseJsonResponse<T>(res: Response): Promise<T> {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error((data as { error?: string }).error || '요청 처리 중 오류가 발생했습니다.');
  }
  return data as T;
}

export async function createConsultation(
  input: CreateConsultationInput
): Promise<PublicConsultationItem> {
  const res = await fetch('/api/consultations', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
  const data = await parseJsonResponse<{
    consultation: PublicConsultationItem;
    notification?: NotificationDeliverySummary;
  }>(res);
  saveRecentReceipt({
    receiptCode: data.consultation.receiptCode,
    name: data.consultation.name,
    source: data.consultation.source,
    createdAt: data.consultation.createdAt,
  });
  return {
    ...data.consultation,
    notification: data.notification,
  };
}

export async function lookupConsultationsByCode(
  receiptCode: string
): Promise<PublicConsultationItem[]> {
  const params = new URLSearchParams({ receiptCode: receiptCode.trim() });
  const res = await fetch(`/api/consultations/lookup?${params.toString()}`);
  const data = await parseJsonResponse<{ items: PublicConsultationItem[] }>(res);
  return data.items;
}

export async function lookupConsultationsByCustomer(
  name: string,
  phone: string
): Promise<PublicConsultationItem[]> {
  const params = new URLSearchParams({
    name: name.trim(),
    phone: phone.trim(),
  });
  const res = await fetch(`/api/consultations/lookup?${params.toString()}`);
  const data = await parseJsonResponse<{ items: PublicConsultationItem[] }>(res);
  return data.items;
}

export async function adminLogin(pin: string): Promise<string> {
  const res = await fetch('/api/admin/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ pin }),
  });
  const data = await parseJsonResponse<{ ok: boolean; token: string }>(res);
  setStoredAdminToken(data.token);
  return data.token;
}

export async function verifyAdminSession(token: string): Promise<boolean> {
  const res = await fetch('/api/admin/session', {
    headers: { 'x-admin-token': token },
  });
  return res.ok;
}

export async function changeAdminPin(
  token: string,
  currentPin: string,
  newPin: string
): Promise<void> {
  const res = await fetch('/api/admin/change-pin', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-admin-token': token,
    },
    body: JSON.stringify({ currentPin, newPin }),
  });
  await parseJsonResponse<{ ok: boolean }>(res);
}

export async function fetchAdminConsultations(
  token: string,
  filters?: { status?: string; source?: string; q?: string }
): Promise<{ items: ConsultationRecord[]; stats: ConsultationStats }> {
  const params = new URLSearchParams();
  if (filters?.status && filters.status !== 'all') params.set('status', filters.status);
  if (filters?.source && filters.source !== 'all') params.set('source', filters.source);
  if (filters?.q?.trim()) params.set('q', filters.q.trim());

  const queryStr = params.toString();
  const res = await fetch(`/api/admin/consultations${queryStr ? `?${queryStr}` : ''}`, {
    headers: { 'x-admin-token': token },
  });
  return parseJsonResponse<{ items: ConsultationRecord[]; stats: ConsultationStats }>(res);
}

export async function updateAdminConsultation(
  token: string,
  id: string,
  patch: {
    status?: ConsultationStatus;
    adminReply?: string;
    adminMemo?: string;
    preferredDate?: string;
  }
): Promise<ConsultationRecord> {
  const res = await fetch(`/api/admin/consultations/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      'x-admin-token': token,
    },
    body: JSON.stringify(patch),
  });
  const data = await parseJsonResponse<{ item: ConsultationRecord }>(res);
  return data.item;
}

export async function deleteAdminConsultation(token: string, id: string): Promise<void> {
  const res = await fetch(`/api/admin/consultations/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: { 'x-admin-token': token },
  });
  await parseJsonResponse<{ ok: boolean }>(res);
}

export function exportConsultationsToCsv(items: ConsultationRecord[]) {
  const headers = [
    '접수번호',
    '접수일시',
    '진행상태',
    '유입경로',
    '고객명',
    '연락처',
    '주거형태',
    '지역/단지',
    '평형',
    '시공범위',
    '관심제품',
    '예상견적',
    '실측희망일',
    '문의내용',
    '고객안내답변',
    '내부관리자메모',
  ];

  const escapeCsv = (val: string) => {
    const str = String(val ?? '').replace(/"/g, '""');
    return `"${str}"`;
  };

  const rows = items.map((r) =>
    [
      r.receiptCode,
      new Date(r.createdAt).toLocaleString('ko-KR'),
      r.status,
      r.source,
      r.name,
      r.phone,
      r.buildingType,
      r.region,
      r.pyeong,
      r.scope,
      r.productSpec,
      r.estimateRange,
      r.preferredDate,
      r.message,
      r.adminReply,
      r.adminMemo,
    ]
      .map(escapeCsv)
      .join(',')
  );

  const bom = '\uFEFF';
  const csvContent = bom + [headers.map(escapeCsv).join(','), ...rows].join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `JS_WINDOW_상담신청내역_${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
