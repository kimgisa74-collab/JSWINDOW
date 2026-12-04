import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const DATA_DIR = path.resolve(__dirname, 'data');
const CONSULTATIONS_FILE = path.join(DATA_DIR, 'consultations.json');
const ADMIN_CONFIG_FILE = path.join(DATA_DIR, 'admin-config.json');

type ConsultationStatus = '상담접수' | '실측예약' | '견적완료' | '시공확정' | '보류/취소';
type ConsultationSource = '홈페이지 상담' | '무료 방문실측' | '실시간 셀프견적' | '온라인 견적문의';

interface NotificationDeliverySummary {
  recipient: string;
  recipientRaw: string;
  smsStatus: 'sent' | 'ready' | 'failed';
  kakaoStatus: 'sent' | 'ready' | 'failed';
  formattedMessage: string;
  attemptedAt: string;
}

interface ConsultationRecord {
  id: string;
  receiptCode: string;
  name: string;
  phone: string;
  buildingType: string;
  region: string;
  pyeong: string;
  scope: string;
  productSpec: string;
  estimateRange: string;
  preferredDate: string;
  message: string;
  source: ConsultationSource;
  status: ConsultationStatus;
  adminReply: string;
  adminMemo: string;
  notification?: NotificationDeliverySummary;
  createdAt: string;
  updatedAt: string;
}

interface AdminConfig {
  pinHash: string;
  sessionSecret: string;
  updatedAt: string;
}

const VALID_STATUSES: ConsultationStatus[] = [
  '상담접수',
  '실측예약',
  '견적완료',
  '시공확정',
  '보류/취소',
];

const VALID_SOURCES: ConsultationSource[] = [
  '홈페이지 상담',
  '무료 방문실측',
  '실시간 셀프견적',
  '온라인 견적문의',
];

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function hashPin(pin: string): string {
  return crypto.createHash('sha256').update(`jswindow-admin-pin:${pin}`).digest('hex');
}

function loadAdminConfig(): AdminConfig {
  ensureDataDir();
  if (fs.existsSync(ADMIN_CONFIG_FILE)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(ADMIN_CONFIG_FILE, 'utf-8')) as AdminConfig;
      if (parsed.pinHash && parsed.sessionSecret) {
        return parsed;
      }
    } catch {
      // Recreate config if corrupted
    }
  }
  const initialPin = process.env.ADMIN_PIN || '7438';
  const config: AdminConfig = {
    pinHash: hashPin(initialPin),
    sessionSecret: crypto.randomBytes(32).toString('hex'),
    updatedAt: new Date().toISOString(),
  };
  fs.writeFileSync(ADMIN_CONFIG_FILE, JSON.stringify(config, null, 2), 'utf-8');
  return config;
}

function saveAdminConfig(config: AdminConfig) {
  ensureDataDir();
  fs.writeFileSync(ADMIN_CONFIG_FILE, JSON.stringify(config, null, 2), 'utf-8');
}

function getSeedConsultations(): ConsultationRecord[] {
  const now = Date.now();
  const h = (hoursAgo: number) => new Date(now - hoursAgo * 3600 * 1000).toISOString();

  return [
    {
      id: 'cons-seed-001',
      receiptCode: 'JS-20261119-8421',
      name: '김민수',
      phone: '010-4821-3910',
      buildingType: '아파트',
      region: '경기도 화성시 동탄2신도시 시범단지',
      pyeong: '34평',
      scope: '세대 전체 올교체',
      productSpec: 'LX Z:IN 뷰프레임 285S(베젤리스) + 28mm 더블로이',
      estimateRange: '1,180만 ~ 1,320만 원',
      preferredDate: '2026-11-24',
      message: '거주 중이라 가구 보양 후 원데이 시공 희망합니다. 오전 10시 실측 가능할까요?',
      source: '홈페이지 상담',
      status: '실측예약',
      adminReply:
        '안녕하세요 김민수 고객님, JS WINDOW입니다. 11월 24일 오전 10시 화성 본사 수석 실측 팀장 방문으로 예약 확정되었습니다. 당일 무료 레이저 실측 후 정찰 견적서를 안내해 드리겠습니다.',
      adminMemo: '34평 확장형, 거실 285S 베젤리스 희망. 11/24 10시 박팀장 배정 완료.',
      createdAt: h(5),
      updatedAt: h(3),
    },
    {
      id: 'cons-seed-002',
      receiptCode: 'JS-20261119-5190',
      name: '박서연',
      phone: '010-7712-9043',
      buildingType: '아파트',
      region: '경기도 광명시 철산 래미안 자이',
      pyeong: '25평',
      scope: '발코니 외창 교체',
      productSpec: 'LX Z:IN 뷰프레임 140S/250S + 26mm 더블로이',
      estimateRange: '520만 ~ 590만 원',
      preferredDate: '2026-11-26',
      message: '이사 입주 전 인테리어 공정 일정에 맞춰 시공하고 싶습니다. 도배 전 작업 날짜 조율 부탁드립니다.',
      source: '실시간 셀프견적',
      status: '상담접수',
      adminReply: '',
      adminMemo: '광명 사무실 인근 현장. 해피콜 예정.',
      createdAt: h(2),
      updatedAt: h(2),
    },
    {
      id: 'cons-seed-003',
      receiptCode: 'JS-20261118-3079',
      name: '이정훈',
      phone: '010-9103-6625',
      buildingType: '아파트',
      region: '경기도 안양시 동안구 평촌 꿈마을',
      pyeong: '42평',
      scope: '세대 전체 올교체',
      productSpec: 'LX Z:IN 뷰프레임 145S/265S 알루미늄 레일 + 28mm 슈퍼더블로이',
      estimateRange: '1,420만 ~ 1,560만 원',
      preferredDate: '2026-11-22',
      message: '주말 무료 방문실측 및 카드 무이자 할부 안내 요청드립니다.',
      source: '무료 방문실측',
      status: '견적완료',
      adminReply:
        '이정훈 고객님, 실측 결과를 반영한 최종 정찰 견적서(철거·사다리차·보양·10년 보증 포함)를 문자 및 이메일로 발송해 드렸습니다. 시공 희망일 확정 시 화성 직영공장에서 즉시 제작 착수합니다.',
      adminMemo: '실측 완료. 최종 확정가 1,460만원(VAT 포함). 시공일 협의 중.',
      createdAt: h(28),
      updatedAt: h(12),
    },
  ];
}

function loadConsultations(): ConsultationRecord[] {
  ensureDataDir();
  if (!fs.existsSync(CONSULTATIONS_FILE)) {
    const seeded = getSeedConsultations();
    fs.writeFileSync(CONSULTATIONS_FILE, JSON.stringify(seeded, null, 2), 'utf-8');
    return seeded;
  }
  try {
    const raw = fs.readFileSync(CONSULTATIONS_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed as ConsultationRecord[];
    }
  } catch {
    // Fallback if file is empty or unreadable
  }
  return [];
}

function saveConsultations(records: ConsultationRecord[]) {
  ensureDataDir();
  const tmpFile = `${CONSULTATIONS_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(records, null, 2), 'utf-8');
  fs.renameSync(tmpFile, CONSULTATIONS_FILE);
}

function normalizePhone(phone: string): string {
  return phone.replace(/[^0-9]/g, '');
}

function maskPhone(phone: string): string {
  const digits = normalizePhone(phone);
  if (digits.length === 11) {
    return `${digits.slice(0, 3)}-****-${digits.slice(7)}`;
  }
  if (digits.length === 10) {
    return `${digits.slice(0, 3)}-***-${digits.slice(6)}`;
  }
  if (digits.length >= 4) {
    return `***-****-${digits.slice(-4)}`;
  }
  return '***-****-****';
}

function generateReceiptCode(existing: ConsultationRecord[]): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const existingCodes = new Set(existing.map((r) => r.receiptCode));

  for (let i = 0; i < 20; i++) {
    const rand = String(Math.floor(1000 + Math.random() * 9000));
    const code = `JS-${y}${m}${d}-${rand}`;
    if (!existingCodes.has(code)) {
      return code;
    }
  }
  return `JS-${y}${m}${d}-${String(Date.now()).slice(-4)}`;
}

function signAdminToken(secret: string): string {
  const issuedAt = Date.now();
  const payload = `jswindow-admin.${issuedAt}`;
  const sig = crypto.createHmac('sha256', secret).update(payload).digest('hex');
  return `${payload}.${sig}`;
}

function verifyAdminToken(token: string | undefined, secret: string): boolean {
  if (!token) return false;
  const parts = token.split('.');
  if (parts.length !== 3 || parts[0] !== 'jswindow-admin') return false;
  const issuedAt = Number(parts[1]);
  if (!Number.isFinite(issuedAt)) return false;
  // Valid for 12 hours
  if (Date.now() - issuedAt > 12 * 3600 * 1000) return false;

  const expectedSig = crypto
    .createHmac('sha256', secret)
    .update(`${parts[0]}.${parts[1]}`)
    .digest('hex');

  try {
    return crypto.timingSafeEqual(Buffer.from(parts[2]), Buffer.from(expectedSig));
  } catch {
    return false;
  }
}

function sanitizeText(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

const DEFAULT_ADMIN_NOTIFY_PHONE = '01058917438';

function getAdminNotifyPhoneDigits(): string {
  const configured = normalizePhone(process.env.ADMIN_NOTIFY_PHONE || DEFAULT_ADMIN_NOTIFY_PHONE);
  return configured.length >= 10 ? configured : DEFAULT_ADMIN_NOTIFY_PHONE;
}

function formatKoreanPhone(digits: string): string {
  if (digits.length === 11) {
    return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
  }
  if (digits.length === 10) {
    return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;
  }
  return digits;
}

function formatConsultationNotification(record: ConsultationRecord): string {
  const lines = [
    `[JS WINDOW ${record.source} 접수]`,
    `접수번호: ${record.receiptCode}`,
    `고객명: ${record.name}`,
    `연락처: ${record.phone}`,
    `지역/단지: ${record.region}`,
    `건물/평형: ${record.buildingType} / ${record.pyeong}`,
    `시공범위: ${record.scope}`,
    `관심제품: ${record.productSpec}`,
  ];

  if (record.estimateRange) {
    lines.push(`예상견적: ${record.estimateRange}`);
  }
  if (record.preferredDate) {
    lines.push(`희망일정: ${record.preferredDate}`);
  }
  if (record.message) {
    lines.push(`문의내용: ${record.message}`);
  }

  return lines.join('\n');
}

function buildSolapiAuthHeader(apiKey: string, apiSecret: string): string {
  const date = new Date().toISOString();
  const salt = crypto.randomBytes(16).toString('hex');
  const signature = crypto
    .createHmac('sha256', apiSecret)
    .update(`${date}${salt}`)
    .digest('hex');
  return `HMAC-SHA256 apiKey=${apiKey}, date=${date}, salt=${salt}, signature=${signature}`;
}

function isSafeHttpsWebhookUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    if (parsed.username || parsed.password) return false;
    const host = parsed.hostname.toLowerCase().replace(/^\[|\]$/g, '');
    if (
      host === 'localhost' ||
      host.endsWith('.localhost') ||
      host.endsWith('.local') ||
      host === '0.0.0.0' ||
      host === '::1' ||
      host === '::' ||
      host.startsWith('127.') ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      host.startsWith('169.254.') ||
      host.startsWith('fc') ||
      host.startsWith('fd') ||
      host.startsWith('fe80') ||
      host.startsWith('::ffff:127.') ||
      host.startsWith('::ffff:10.') ||
      host.startsWith('::ffff:192.168.') ||
      host.startsWith('::ffff:169.254.')
    ) {
      return false;
    }
    const private172 = /^(::ffff:)?172\.(1[6-9]|2\d|3[0-1])\./;
    if (private172.test(host)) return false;
    return true;
  } catch {
    return false;
  }
}

async function dispatchAdminNotifications(
  record: ConsultationRecord
): Promise<NotificationDeliverySummary> {
  const recipientRaw = getAdminNotifyPhoneDigits();
  const recipient = formatKoreanPhone(recipientRaw);
  const formattedMessage = formatConsultationNotification(record);
  const attemptedAt = new Date().toISOString();

  let smsStatus: 'sent' | 'ready' | 'failed' = 'ready';
  let kakaoStatus: 'sent' | 'ready' | 'failed' = 'ready';

  const solapiApiKey = (process.env.SOLAPI_API_KEY || '').trim();
  const solapiApiSecret = (process.env.SOLAPI_API_SECRET || '').trim();
  const solapiSenderPhone = normalizePhone(process.env.SOLAPI_SENDER_PHONE || '');
  const kakaoPfId = (process.env.KAKAO_PFID || '').trim();
  const kakaoTemplateId = (process.env.KAKAO_TEMPLATE_ID || '').trim();
  const kakaoWebhookUrl = (process.env.KAKAO_WEBHOOK_URL || '').trim();

  // 1. Automated SMS (LMS) via Solapi v4 REST API
  if (solapiApiKey && solapiApiSecret && solapiSenderPhone.length >= 8) {
    try {
      const smsRes = await fetch('https://api.solapi.com/messages/v4/send-many/detail', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: buildSolapiAuthHeader(solapiApiKey, solapiApiSecret),
        },
        body: JSON.stringify({
          messages: [
            {
              to: recipientRaw,
              from: solapiSenderPhone,
              type: 'LMS',
              subject: `[JS WINDOW] ${record.source}`,
              text: formattedMessage,
            },
          ],
        }),
        signal: AbortSignal.timeout(6000),
      });
      smsStatus = smsRes.ok ? 'sent' : 'failed';
    } catch {
      smsStatus = 'failed';
    }
  }

  // 2. Automated KakaoTalk via Solapi AlimTalk or verified HTTPS webhook
  if (solapiApiKey && solapiApiSecret && kakaoPfId && kakaoTemplateId) {
    try {
      const kakaoRes = await fetch('https://api.solapi.com/messages/v4/send-many/detail', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: buildSolapiAuthHeader(solapiApiKey, solapiApiSecret),
        },
        body: JSON.stringify({
          messages: [
            {
              to: recipientRaw,
              from: solapiSenderPhone.length >= 8 ? solapiSenderPhone : recipientRaw,
              type: 'ATA',
              text: formattedMessage,
              kakaoOptions: {
                pfId: kakaoPfId,
                templateId: kakaoTemplateId,
                disableSms: false,
                variables: {
                  '#{source}': record.source,
                  '#{receiptCode}': record.receiptCode,
                  '#{name}': record.name,
                  '#{phone}': record.phone,
                  '#{region}': record.region,
                  '#{buildingType}': record.buildingType,
                  '#{pyeong}': record.pyeong,
                  '#{scope}': record.scope,
                  '#{preferredDate}': record.preferredDate || '미지정',
                  '#{message}': record.message || '없음',
                },
              },
            },
          ],
        }),
        signal: AbortSignal.timeout(6000),
      });
      kakaoStatus = kakaoRes.ok ? 'sent' : 'failed';
    } catch {
      kakaoStatus = 'failed';
    }
  } else if (kakaoWebhookUrl && isSafeHttpsWebhookUrl(kakaoWebhookUrl)) {
    try {
      const webhookRes = await fetch(kakaoWebhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          channel: 'kakaotalk',
          recipient,
          recipientRaw,
          text: formattedMessage,
          consultation: {
            receiptCode: record.receiptCode,
            source: record.source,
            name: record.name,
            phone: record.phone,
            region: record.region,
            buildingType: record.buildingType,
            pyeong: record.pyeong,
            scope: record.scope,
            productSpec: record.productSpec,
            estimateRange: record.estimateRange,
            preferredDate: record.preferredDate,
            message: record.message,
            createdAt: record.createdAt,
          },
        }),
        signal: AbortSignal.timeout(6000),
      });
      kakaoStatus = webhookRes.ok ? 'sent' : 'failed';
    } catch {
      kakaoStatus = 'failed';
    }
  }

  return {
    recipient,
    recipientRaw,
    smsStatus,
    kakaoStatus,
    formattedMessage,
    attemptedAt,
  };
}

function toPublicLookup(r: ConsultationRecord) {
  return {
    id: r.id,
    receiptCode: r.receiptCode,
    name: r.name,
    phoneMasked: maskPhone(r.phone),
    buildingType: r.buildingType,
    region: r.region,
    pyeong: r.pyeong,
    scope: r.scope,
    productSpec: r.productSpec,
    estimateRange: r.estimateRange,
    preferredDate: r.preferredDate,
    message: r.message,
    source: r.source,
    status: r.status,
    adminReply: r.adminReply,
    createdAt: r.createdAt,
    updatedAt: r.updatedAt,
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '256kb' }));

  // Initialize storage files on boot
  let adminConfig = loadAdminConfig();
  loadConsultations();

  const requireAdmin = (req: Request, res: Response, next: NextFunction) => {
    const token =
      (req.headers['x-admin-token'] as string | undefined) ||
      req.headers.authorization?.replace(/^Bearer\s+/i, '');
    if (!verifyAdminToken(token, adminConfig.sessionSecret)) {
      res.status(401).json({ error: '관리자 인증이 필요합니다. 다시 로그인해 주세요.' });
      return;
    }
    next();
  };

  // 1. Public: Create a consultation application & dispatch SMS / KakaoTalk alerts
  app.post('/api/consultations', async (req: Request, res: Response) => {
    const body = req.body ?? {};
    const name = sanitizeText(body.name, 60);
    const phone = sanitizeText(body.phone, 30);

    if (!name || normalizePhone(phone).length < 8) {
      res.status(400).json({ error: '성함과 올바른 연락처를 입력해 주세요.' });
      return;
    }

    const rawSource = sanitizeText(body.source, 40) as ConsultationSource;
    const source: ConsultationSource = VALID_SOURCES.includes(rawSource)
      ? rawSource
      : '홈페이지 상담';

    const records = loadConsultations();
    const nowIso = new Date().toISOString();
    const receiptCode = generateReceiptCode(records);

    const newRecord: ConsultationRecord = {
      id: `cons-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
      receiptCode,
      name,
      phone,
      buildingType: sanitizeText(body.buildingType, 40) || '아파트',
      region: sanitizeText(body.region, 120) || '미기재',
      pyeong: sanitizeText(body.pyeong, 30) || '미기재',
      scope: sanitizeText(body.scope, 80) || '상담 후 결정',
      productSpec: sanitizeText(body.productSpec, 140) || 'LX Z:IN 창호 뷰프레임',
      estimateRange: sanitizeText(body.estimateRange, 80) || '',
      preferredDate: sanitizeText(body.preferredDate, 30) || '',
      message: sanitizeText(body.message, 2000) || '',
      source,
      status: '상담접수',
      adminReply: '',
      adminMemo: '',
      createdAt: nowIso,
      updatedAt: nowIso,
    };

    const notification = await dispatchAdminNotifications(newRecord);
    newRecord.notification = notification;

    records.unshift(newRecord);
    saveConsultations(records);

    res.status(201).json({
      consultation: toPublicLookup(newRecord),
      notification,
    });
  });

  // 2. Public: Customer self-lookup by receiptCode OR (name + phone)
  app.get('/api/consultations/lookup', (req: Request, res: Response) => {
    const receiptCode = sanitizeText(req.query.receiptCode, 40).toUpperCase();
    const name = sanitizeText(req.query.name, 60);
    const phone = normalizePhone(sanitizeText(req.query.phone, 30));

    const records = loadConsultations();

    if (receiptCode) {
      const matched = records.filter((r) => r.receiptCode.toUpperCase() === receiptCode);
      res.json({ items: matched.map(toPublicLookup) });
      return;
    }

    if (name && phone.length >= 8) {
      const matched = records.filter(
        (r) =>
          r.name.replace(/\s+/g, '') === name.replace(/\s+/g, '') &&
          normalizePhone(r.phone) === phone
      );
      res.json({ items: matched.map(toPublicLookup) });
      return;
    }

    res.status(400).json({ error: '접수번호 또는 성함과 연락처를 정확히 입력해 주세요.' });
  });

  // 3. Admin Auth: Verify PIN & issue token
  app.post('/api/admin/login', (req: Request, res: Response) => {
    const pin = sanitizeText(req.body?.pin, 32);
    if (!pin || hashPin(pin) !== adminConfig.pinHash) {
      res.status(401).json({ error: '관리자 비밀번호가 올바르지 않습니다.' });
      return;
    }
    const token = signAdminToken(adminConfig.sessionSecret);
    res.json({ ok: true, token });
  });

  // 4. Admin Auth: Verify current session
  app.get('/api/admin/session', requireAdmin, (_req: Request, res: Response) => {
    res.json({ authenticated: true });
  });

  // 5. Admin Auth: Change Admin PIN
  app.post('/api/admin/change-pin', requireAdmin, (req: Request, res: Response) => {
    const currentPin = sanitizeText(req.body?.currentPin, 32);
    const newPin = sanitizeText(req.body?.newPin, 32);

    if (!currentPin || hashPin(currentPin) !== adminConfig.pinHash) {
      res.status(400).json({ error: '현재 비밀번호가 일치하지 않습니다.' });
      return;
    }
    if (newPin.length < 4) {
      res.status(400).json({ error: '새 비밀번호는 4자리 이상으로 설정해 주세요.' });
      return;
    }

    adminConfig = {
      ...adminConfig,
      pinHash: hashPin(newPin),
      updatedAt: new Date().toISOString(),
    };
    saveAdminConfig(adminConfig);
    res.json({ ok: true });
  });

  // 6. Admin: List all consultations with KPI summary
  app.get('/api/admin/consultations', requireAdmin, (req: Request, res: Response) => {
    const statusFilter = sanitizeText(req.query.status, 30);
    const sourceFilter = sanitizeText(req.query.source, 40);
    const q = sanitizeText(req.query.q, 100).toLowerCase();

    const all = loadConsultations().sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    const todayStr = new Date().toISOString().slice(0, 10);
    const stats = {
      total: all.length,
      pending: all.filter((r) => r.status === '상담접수').length,
      survey: all.filter((r) => r.status === '실측예약').length,
      quoted: all.filter((r) => r.status === '견적완료').length,
      confirmed: all.filter((r) => r.status === '시공확정').length,
      cancelled: all.filter((r) => r.status === '보류/취소').length,
      todayCount: all.filter((r) => r.createdAt.slice(0, 10) === todayStr).length,
    };

    const items = all.filter((r) => {
      if (statusFilter && statusFilter !== 'all' && r.status !== statusFilter) return false;
      if (sourceFilter && sourceFilter !== 'all' && r.source !== sourceFilter) return false;
      if (q) {
        const hay = [
          r.receiptCode,
          r.name,
          r.phone,
          r.region,
          r.pyeong,
          r.buildingType,
          r.productSpec,
          r.message,
          r.adminMemo,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    res.json({ items, stats });
  });

  // 7. Admin: Update consultation status / official reply / internal memo
  app.patch('/api/admin/consultations/:id', requireAdmin, (req: Request, res: Response) => {
    const { id } = req.params;
    const records = loadConsultations();
    const idx = records.findIndex((r) => r.id === id);

    if (idx === -1) {
      res.status(404).json({ error: '해당 상담신청 내역을 찾을 수 없습니다.' });
      return;
    }

    const target = records[idx];
    const body = req.body ?? {};

    if (typeof body.status === 'string') {
      const nextStatus = body.status as ConsultationStatus;
      if (!VALID_STATUSES.includes(nextStatus)) {
        res.status(400).json({ error: '유효하지 않은 진행 상태입니다.' });
        return;
      }
      target.status = nextStatus;
    }

    if (typeof body.adminReply === 'string') {
      target.adminReply = body.adminReply.trim().slice(0, 2000);
    }

    if (typeof body.adminMemo === 'string') {
      target.adminMemo = body.adminMemo.trim().slice(0, 2000);
    }

    if (typeof body.preferredDate === 'string') {
      target.preferredDate = body.preferredDate.trim().slice(0, 30);
    }

    target.updatedAt = new Date().toISOString();
    records[idx] = target;
    saveConsultations(records);

    res.json({ item: target });
  });

  // 8. Admin: Delete a consultation record
  app.delete('/api/admin/consultations/:id', requireAdmin, (req: Request, res: Response) => {
    const { id } = req.params;
    const records = loadConsultations();
    const next = records.filter((r) => r.id !== id);
    if (next.length === records.length) {
      res.status(404).json({ error: '삭제할 상담신청 내역을 찾을 수 없습니다.' });
      return;
    }
    saveConsultations(next);
    res.json({ ok: true });
  });

  // Frontend serving: Vite middleware in dev, static dist in production
  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const indexHtmlPath = path.join(distDir, 'index.html');
    const cachedHtml = fs.existsSync(indexHtmlPath)
      ? fs.readFileSync(indexHtmlPath, 'utf-8')
      : '';

    app.use(express.static(distDir, { index: false }));
    app.get('*', (req, res) => {
      if (!cachedHtml) {
        res.sendFile(indexHtmlPath);
        return;
      }

      let baseOrigin = '';
      const envAppUrl = (process.env.APP_URL || '').trim();
      if (envAppUrl) {
        try {
          const parsed = new URL(envAppUrl);
          if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
            baseOrigin = parsed.origin;
          }
        } catch {
          // Ignore malformed APP_URL
        }
      }

      if (!baseOrigin) {
        const rawHost = (req.get('x-forwarded-host') || req.get('host') || '').split(',')[0].trim();
        if (/^[a-zA-Z0-9.-]+(:[0-9]{1,5})?$/.test(rawHost)) {
          const proto = req.get('x-forwarded-proto') === 'http' ? 'http' : 'https';
          baseOrigin = `${proto}://${rawHost}`;
        }
      }

      const ogPath = '/assets/aistudio/______9_92a57728.png';
      const renderedHtml = baseOrigin
        ? cachedHtml
            .replaceAll(`content="${ogPath}"`, `content="${baseOrigin}${ogPath}"`)
            .replaceAll(`"image": "${ogPath}"`, `"image": "${baseOrigin}${ogPath}"`)
        : cachedHtml;

      res.type('html').send(renderedHtml);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`JS WINDOW server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
