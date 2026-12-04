export type MainNavId = 
  | 'home'
  | 'about'
  | 'products'
  | 'process'
  | 'portfolio'
  | 'estimate'
  | 'cs';

export type ActiveTab = MainNavId | 'gallery' | 'quote' | 'support';

export type SubMenuId = 
  // About submenus
  | 'about-greeting'
  | 'about-window-process'
  | 'about-glass-process'
  | 'about-cert'
  | 'about-location'
  // Products submenus
  | 'prod-balcony'
  | 'prod-interior'
  | 'prod-system'
  | 'prod-door'
  | 'prod-glass'
  // Process submenus
  | 'process-window'
  | 'process-glass'
  // Portfolio submenus
  | 'port-all'
  | 'port-apt'
  | 'port-house'
  | 'port-commercial'
  // Estimate
  | 'est-form'
  | 'est-board'
  | 'est-calc'
  // CS
  | 'cs-faq'
  | 'cs-notice';

export interface EstimatePost {
  id: string;
  title: string;
  author: string;
  location: string;
  pyeong: number;
  buildingType: string;
  date: string;
  status: '견적완료' | '상담접수' | '실측예약' | '시공확정';
  scope: string;
  phoneMasked: string;
  content: string;
  adminReply?: string;
  isSecret: boolean;
}

export interface ProcessStep {
  step: number;
  title: string;
  name: string;
  desc: string;
  detail: string;
  specs: string[];
  equipment: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  grade: string;
  year: string;
  code: string;
  desc: string;
  image?: string;
}

export interface IncludedBenefit {
  id: string;
  title: string;
  desc: string;
  image: string;
  badge: string;
}

export interface HardwareOption {
  id: string;
  title: string;
  desc: string;
  image: string;
  badge: string;
  priceNote?: string;
}

export type BuildingType = 'apartment' | 'villa' | 'house' | 'commercial';

export interface GalleryProject {
  id: string;
  title: string;
  category: 'apartment' | 'villa' | 'commercial' | 'system' | 'folding';
  categoryLabel: string;
  location: string;
  buildingType: string;
  pyeong: number;
  completedDate: string;
  duration: string;
  brand: string;
  productType: string;
  glassSpec: string;
  energyRating: string;
  image?: string;
  beforeImageTitle: string;
  afterImageTitle: string;
  beforeDesc: string;
  afterDesc: string;
  specs: {
    livingBalcony: string;
    bedRoom: string;
    kitchen: string;
    specialFeature: string;
  };
  review: {
    author: string;
    rating: number;
    comment: string;
  };
  accentColor: string;
}

export interface ProductItem {
  id: string;
  name: string;
  subName?: string;
  category: 'balcony' | 'interior' | 'system' | 'door' | 'glass';
  categoryName: string;
  tagline: string;
  description: string;
  thickness: string;
  glassThickness?: string;
  models?: string[];
  bezelLess?: boolean;
  image?: string;
  insulationGrade: string;
  airTightness: string;
  keyFeatures: string[];
  recommendedFor: string;
  brandOptions: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
  category: '시공/공정' | '견적/비용' | 'A/S보증' | '자재/단열';
}

export type ConsultationStatus =
  | '상담접수'
  | '실측예약'
  | '견적완료'
  | '시공확정'
  | '보류/취소';

export type ConsultationSource =
  | '홈페이지 상담'
  | '무료 방문실측'
  | '실시간 셀프견적'
  | '온라인 견적문의';

export interface NotificationDeliverySummary {
  recipient: string;
  recipientRaw: string;
  smsStatus: 'sent' | 'ready' | 'failed';
  kakaoStatus: 'sent' | 'ready' | 'failed';
  formattedMessage: string;
  attemptedAt: string;
}

export interface ConsultationRecord {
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

export interface PublicConsultationItem {
  id: string;
  receiptCode: string;
  name: string;
  phoneMasked: string;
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
  notification?: NotificationDeliverySummary;
  createdAt: string;
  updatedAt: string;
}

export interface ConsultationStats {
  total: number;
  pending: number;
  survey: number;
  quoted: number;
  confirmed: number;
  cancelled: number;
  todayCount: number;
}

