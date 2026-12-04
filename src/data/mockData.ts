import {
  GalleryProject,
  ProductItem,
  FAQItem,
  ProcessStep,
  CertificateItem,
  EstimatePost,
  IncludedBenefit,
  HardwareOption
} from '../types';

export const COMPANY_INFO = {
  name: '(주)JS 윈도우 (JS WINDOW)',
  brandTitle: 'JS WINDOW',
  initials: 'JS',
  tagline: 'LX글라스 · LX Z:IN 공식 인증 창호·유리 제작 및 시공 전문',
  legalName: '(주)JS 윈도우',
  ceo: '박경원',
  regNumber: '675-71-00594',
  lxCertNumber: 'LX-GLASS-CERT-2024-0891호',
  mainPhone: '031-355-3079',
  subPhone: '031-355-3079',
  mobilePhone: '010-5891-7438',
  fax: '031-355-8398',
  email: 'kwparka@naver.com',
  blogUrl: 'https://blog.naver.com/stayinydp',
  officeAddress: '경기도 안양시 동안구 엘에스로 92, 14동 233호(호계동, 국제유통단지)',
  factoryAddress: '경기도 화성시 마도면 마도서길127번길 20-17',
  showroomAddress: '경기도 안양시 동안구 엘에스로 92, 14동 233호(호계동, 국제유통단지)',
  workHours: '평일 08:30 ~ 18:30 / 토요일 09:00 ~ 16:00 (일요일·공휴일 휴무, 견적문의 24시간 온라인 접수)',
  stats: {
    experienceYears: 22,
    cumulativeInstallations: '18,500+',
    factoryArea: '1300평',
    satisfactionRate: '99.6%',
    warrantyYears: 10
  }
};

export const WINDOW_PROCESS_STEPS: ProcessStep[] = [
  {
    step: 1,
    title: 'STEP 01',
    name: '원자재 입고 및 정품 품질검수',
    desc: 'LX 정품 PVC 프로파일 입고 시 치수 정밀도, 표면 광택 및 두께 규격을 엄격히 전수 검사합니다.',
    detail: '국가공인 KS 규격을 충족하는 친환경 무연(Pb-Free) 정품 프로파일만을 엄선하여 직영 창고에 체계적으로 보관합니다.',
    specs: ['LX 본사 정품 바코드 확인', '두께 및 휨 검사', '친환경 원자재 검증'],
    equipment: '디지털 정밀 버니어 캘리퍼스 & 초음파 두께 측정기'
  },
  {
    step: 2,
    title: 'STEP 02',
    name: 'CNC 4축 정밀 컴퓨터 각도 절단',
    desc: '도면 데이터를 자동 연동하여 오차 ±0.2mm 이내의 무결점 45도 / 90도 양방향 고속 절단을 수행합니다.',
    detail: '다이아몬드 톱날을 적용하여 절단면의 버(Burr)와 뒤틀림을 원천 방지하고 완벽한 용접 밀착면을 확보합니다.',
    specs: ['절단 공차 ±0.2mm', '자동 각도 보정 시스템', '디지털 피딩 자동화'],
    equipment: '독일 Elumatec CNC 2헤드 고속 각도 절단기'
  },
  {
    step: 3,
    title: 'STEP 03',
    name: '아연도금 강철 보강재 삽입 및 피스 체결',
    desc: '풍압과 태풍에 견디도록 프레임 내부 격실에 1.5T~2.0T 고강도 용융 아연도금 강철 보강심재를 삽입합니다.',
    detail: '자동 토크 제어 나사 체결기를 사용하여 300mm 균일 간격으로 정밀 고정하여 프레임 처짐을 영구 차단합니다.',
    specs: ['1.5T~2.0T 용융아연도금강판', '300mm 규정 피치 체결', '부식 방지 방청 처리'],
    equipment: '자동 보강재 피스 체결 로봇 머신'
  },
  {
    step: 4,
    title: 'STEP 04',
    name: '4포인트 동시 열융착 자동 용접',
    desc: '프레임 4개 모서리를 동시에 250℃ 고온으로 완벽 융착하여 이음매 없는 일체형 프레임을 성형합니다.',
    detail: '컴퓨터 제어 용접 타임과 압력으로 모서리 접합 강도를 일반 용접 대비 150% 이상 극대화합니다.',
    specs: ['4헤드 동시 고온 열융착', '모서리 인장강도 극대화', '완벽 누수 방지 구조'],
    equipment: '전자동 4포인트 쿼드 웰딩 시스템'
  },
  {
    step: 5,
    title: 'STEP 05',
    name: 'CNC 코너 클리너 정밀 표면 마감',
    desc: '용접 후 돌출된 비드를 CNC 나이프와 밀링 커터로 매끄럽게 가공하여 미려한 외관을 완성합니다.',
    detail: '가스켓 홈 및 레일 라인까지 미세하게 다듬어 창문 개폐 시 걸림 없는 완벽한 부드러움을 구현합니다.',
    specs: ['미세 비드 자동 제거', '가스켓 레일 정밀 가공', '매끄러운 모서리 마감'],
    equipment: 'CNC 멀티축 자동 코너 클리너'
  },
  {
    step: 6,
    title: 'STEP 06',
    name: 'LX 정품 하드웨어 & 오토락 조립',
    desc: 'LX 정품 롤러, 다중 EPDM 기밀 가스켓, 윈드스토퍼 및 자동잠금 오토락 핸들을 정위치에 체결합니다.',
    detail: '10만 회 개폐 테스트를 통과한 고하중 듀얼 롤러를 장착하여 부드럽고 견고한 구동 성능을 확보합니다.',
    specs: ['고탄성 EPDM 가스켓', 'LX 정품 오토락 잠금장치', '저소음 듀얼 베어링 롤러'],
    equipment: '하드웨어 정밀 토크 렌치 & 레일 수평 정렬 지그'
  },
  {
    step: 7,
    title: 'STEP 07',
    name: '치수·기밀 전수 검사 및 포장 출하',
    desc: '대각선 길이, 수직·수평 정밀도 및 개폐 작동을 전수 테스트한 후 스크래치 방지 보호필름을 래핑합니다.',
    detail: '검사 합격 필증 라벨과 본사 정품 인증 일련번호를 부착하여 현장 시공팀으로 직배송합니다.',
    specs: ['대각 오차 1mm 이내 전수 검사', '정품 인증 라벨 부착', '현장 완제품 보호 패킹'],
    equipment: '레이저 수평 수직 검사대 & 자동 래핑 시스템'
  }
];

export const GLASS_PROCESS_STEPS: ProcessStep[] = [
  {
    step: 1,
    title: 'GLASS 01',
    name: '원판 판유리 자동 로딩 & CNC 재단',
    desc: '대형 LX 원판 판유리를 에어 플로팅 테이블에 흡착 로딩 후 레이저 센서로 최적 수치 절단합니다.',
    detail: '로이(Low-E) 유리 코팅면 손상 없이 컴퓨터 제어 휠로 오차 없이 정밀 스크라이빙합니다.',
    specs: ['5mm~6mm LX 판유리 및 로이유리', '절단 공차 ±0.3mm', '로이 코팅 엣지 딜리션'],
    equipment: '이탈리아 Bottero 전자동 CNC 판유리 절단 라인'
  },
  {
    step: 2,
    title: 'GLASS 02',
    name: '초순수 고압 4단 세척 및 온풍 완전 건조',
    desc: '이온 교환 수지로 정제된 초순수(DI Water)로 유리 표면의 미세 먼지와 유분을 완벽히 세정합니다.',
    detail: '헤파필터 온풍 나이프로 물방울 하나 없이 완전 건조시켜 복층유리 내부의 백화 현상을 원천 방지합니다.',
    specs: ['초순수 4단계 브러시 세척', '헤파필터 에어나이프 급속 건조', '정전기 방지 처리'],
    equipment: '스테인리스 초순수 고압 세척 건조기'
  },
  {
    step: 3,
    title: 'GLASS 03',
    name: 'TPS 초단열 단열간봉 자동 로봇 어플리케이터',
    desc: '알루미늄 간봉 대비 열전도율이 1/1000 수준인 고탄성 TPS(Thermo Plastic Spacer)를 로봇 노즐로 도포합니다.',
    detail: '이음매 없는 4면 일체형 도포로 내부 습기 침투를 영구 차단하고 강력한 접착 단열벽을 형성합니다.',
    specs: ['열전도 1/1000 TPS 단열간봉', '코너 이음매 없는 심리스 공법', '흡습제 내장 컴파운드'],
    equipment: '독일 Bystronic TPS 단열간봉 자동 로봇 어플리케이터'
  },
  {
    step: 4,
    title: 'GLASS 04',
    name: '전자동 아르곤(Ar) 가스 90% 이상 충진 & 롤 압착',
    desc: '밀폐 프레스 챔버 내부를 진공 흡입 후 고순도 아르곤 가스를 90% 이상 자동 충진하고 정밀 압착합니다.',
    detail: '일반 공기 대비 열전도율이 매우 낮은 불활성 가스를 균일하게 가두어 결로와 열손실을 획기적으로 줄입니다.',
    specs: ['고순도 아르곤(Ar) 90% 이상 충진', '챔버 자동 기압 밸런스', '두께 정밀 롤 프레스'],
    equipment: 'Bystronic 고순도 가스 충진 자동 프레스기'
  },
  {
    step: 5,
    title: 'GLASS 05',
    name: '2차 구조용 폴리설파이드 / 실리콘 자동 코킹',
    desc: '외곽 테두리에 내후성과 탄성이 뛰어난 2차 실런트를 자동 로봇으로 균일하고 틈새 없이 도포합니다.',
    detail: '외부 충격과 자외선에 30년 이상 견디는 내구성을 확보하여 완벽한 복층유리 밀폐 품질을 보장합니다.',
    specs: ['2차 구조용 고기밀 실런트', '자동 두께 스캐닝 도포', '완벽 수밀 내후성 보장'],
    equipment: '자동 실런트 익스트루더 로봇'
  },
  {
    step: 6,
    title: 'GLASS 06',
    name: '레이저 수평 양생 및 KS 품질 인증 출하',
    desc: '실런트 경화 양생 후 유리 두께, 내부 가스 농도 및 빛 굴절률을 검사하고 KS L 2003 인증 필증을 발행합니다.',
    detail: 'LX글라스 이맥스 클럽(e-MAX Club) 정품 인증 라벨과 보증 번호가 각인되어 고객 댁으로 직송됩니다.',
    specs: ['KS L 2003 A·B종 정품 인증', '가스 누출 검사', 'LX글라스 e-MAX Club 보증 마크'],
    equipment: '스파크 이미션 가스 분석기 & 완제품 검사대'
  }
];

export const QUALITY_CERTIFICATES: CertificateItem[] = [
  {
    id: 'cert-01',
    title: 'LX GLASS 우수가공 공식 대리점 인증서',
    issuer: '주식회사 LX글라스 (LX Glass)',
    grade: 'LX글라스 e-MAX Club 공식 인증 가공 대리점',
    year: '2026',
    code: 'LX-GLASS-AUTH-2026',
    desc: 'LX글라스(구 한국유리공업) 본사의 엄격한 설비 및 가공 공정 심사를 통과하여 정품 창호 및 초단열 로이유리 공식 제작업체로 공인되었습니다.',
    image: '/assets/kywindow/assets/cert/ks.jpg'
  },
  {
    id: 'cert-02',
    title: 'KS F 3117 (창세트) 국가표준 인증서',
    issuer: '한국표준협회 (KSA)',
    grade: 'KS 인증 획득',
    year: '2026',
    code: '제 18-0428호',
    desc: '단열성, 기밀성, 수밀성, 내풍압성 전 항목에서 국가 산업표준 KS 규격을 완벽 충족하였습니다.',
    image: '/assets/kywindow/assets/cert/ks.jpg'
  },
  {
    id: 'cert-03',
    title: '창호 제조 공법 특허증 (단열 기밀 프레임)',
    issuer: '대한민국 특허청',
    grade: '기술 특허 등록',
    year: '2026',
    code: '특허 제 10-249102호',
    desc: '창틀 코너 기밀성 향상 및 결로 배수턱 구조에 관한 독자적 창호 제조 기술 특허를 보유하고 있습니다.',
    image: '/assets/kywindow/assets/cert/patent.jpg'
  },
  {
    id: 'cert-04',
    title: '메인비즈(MAIN-BIZ) 경영혁신형 중소기업 인증서',
    issuer: '중소벤처기업부',
    grade: '경영혁신형 기업 인증',
    year: '2026',
    code: 'MB-2026-0814',
    desc: '창호 가공 및 자동화 생산 시스템 구축 역량을 공인받은 우수 혁신 중소기업 인증서입니다.',
    image: '/assets/kywindow/assets/cert/mainbiz.jpg'
  },
  {
    id: 'cert-05',
    title: 'ISO 9001 품질경영시스템 인증서',
    issuer: '국제품질인증원',
    grade: 'ISO 9001 인증',
    year: '2026',
    code: 'QA-ISO-9001-LX',
    desc: '원자재 검수부터 가공 조립, 현장 시공 및 사후관리까지 국제 표준 품질경영 시스템을 준수합니다.',
    image: '/assets/kywindow/assets/cert/iso9001.jpg'
  },
  {
    id: 'cert-06',
    title: '공식 10년 품질보증서',
    issuer: '주식회사 제이에스 윈도우',
    grade: '10년 무상 A/S 보증',
    year: '2026',
    code: 'JS-WARRANTY-10Y',
    desc: '정품 프로파일과 복층유리 내구성을 직영 공장에서 10년간 무상으로 보증하는 공식 보증서입니다.',
    image: '/assets/kywindow/assets/cert/warranty-cert-front.jpg'
  }
];

export const KY_INCLUDED_BENEFITS: IncludedBenefit[] = [
  {
    id: 'ben-install',
    title: '시공비 포함',
    desc: '본사 정규직 숙련 시공팀의 정밀 레이저 수평 안착 및 1일 완공 시공비 100% 포함',
    image: '/assets/kywindow/assets/ben/install.jpg',
    badge: '정찰제 기본포함'
  },
  {
    id: 'ben-net',
    title: '방충망 전창 무상',
    desc: '미세 날벌레 및 꽃가루를 차단하는 친환경 고내구성 방충망 전창 무상 제작 제공',
    image: '/assets/kywindow/assets/ben/net.jpg',
    badge: '무상 서비스'
  },
  {
    id: 'ben-carry',
    title: '운반·양중 포함',
    desc: '고층 아파트 사다리차 장비 사용료 및 정밀 유리 양중비 일체 포함 (추가금 제로)',
    image: '/assets/kywindow/assets/ben/carry.jpg',
    badge: '정찰제 기본포함'
  },
  {
    id: 'ben-demo',
    title: '폐자재 철거 처리',
    desc: '기존 노후 알루미늄/샤시 철거 및 폐유리·폐기물 당일 전량 안전 무상 수거',
    image: '/assets/kywindow/assets/ben/demo.jpg',
    badge: '무상 수거'
  }
];

export const KY_HARDWARE_OPTIONS: HardwareOption[] = [
  {
    id: 'opt-flat-design',
    title: '플랫 디자인마감재',
    desc: '창틀과 벽면 사이를 일체감 있게 정밀 마감하여 인테리어 완성도를 극대화하는 플랫 마감재',
    image: '/assets/kywindow/assets/opt/flat-design.jpg',
    badge: '무상 서비스'
  },
  {
    id: 'opt-flat-cap',
    title: '플랫 방충배수캡',
    desc: '창틀 하부 물구멍을 통해 모기, 벌레 등 외부 해충이 침투하지 못하도록 미세망 차단',
    image: '/assets/kywindow/assets/opt/flat-cap.jpg',
    badge: '무상 서비스'
  },
  {
    id: 'opt-flat-striker',
    title: '플랫 스트라이커',
    desc: '창문을 닫았을 때 유격 없이 완벽히 맞물리는 고강도 아연 합금 기밀 체결구',
    image: '/assets/kywindow/assets/opt/flat-striker.jpg',
    badge: 'LX 정품'
  },
  {
    id: 'opt-hidden-closer',
    title: '히든 윈드클로저',
    desc: '외부 강풍이나 태풍 시 틈새로 유입되는 황소바람과 창문 덜컹거림을 완벽 차단',
    image: '/assets/kywindow/assets/opt/hidden-closer.jpg',
    badge: '외풍 차단'
  },
  {
    id: 'opt-hidden-stopper',
    title: '히든 안전스토퍼',
    desc: '창문이 급격하게 닫혀 어린이나 가족의 손이 끼이는 안전사고를 미연에 방지',
    image: '/assets/kywindow/assets/opt/hidden-stopper.jpg',
    badge: '안전 특화'
  },
  {
    id: 'opt-net-handle',
    title: '방충망 전용 핸들',
    desc: '손잡이가 없는 방충망에 가볍게 열고 닫을 수 있도록 장착하는 슬라이딩 핸들',
    image: '/assets/kywindow/assets/opt/net-handle.jpg',
    badge: '편의 옵션'
  }
];

export const KY_GLASS_COMPARISON = {
  singleLoe: {
    title: '일반 로이유리 (은막 1겹)',
    desc: '유리 표면에 은(Ag) 코팅을 1겹 처리하여 실내 난방 온기를 반사하는 기본형 로이유리',
    image: '/assets/kywindow/assets/spec/single-loe.jpg',
    badge: '은막 1겹'
  },
  doubleLoe: {
    title: 'JS WINDOW 더블로이 (은막 2겹)',
    desc: '은(Ag) 코팅을 2겹 처리하여 여름철 뜨거운 태양열 복사선은 반사하고 겨울철 실내 온기는 가두는 최고 등급 스마트 로이유리',
    image: '/assets/kywindow/assets/spec/double-loe.jpg',
    badge: '은막 2겹 (우수)'
  }
};

export const ESTIMATE_POSTS: EstimatePost[] = [
  {
    id: 'post-108',
    title: '시흥 배곧 한라비발디 35평 LX Z:IN 뷰프레임 265S/285S 전체 교체 견적 문의',
    author: '박*현',
    location: '경기도 시흥시 배곧동',
    pyeong: 35,
    buildingType: '아파트',
    date: '2026-11-08',
    status: '견적완료',
    scope: '전체 올교체 (뷰프레임 285S 베젤리스 + 250IS 내창 + TD140S 여닫이도어)',
    phoneMasked: '010-38**-15**',
    content: '확장형 거실이라 슬림한 베젤리스 디자인을 원합니다. LX Z:IN 뷰프레임 285S(베젤리스)와 28mm 로이유리 기준 견적 및 무료 방문실측 일정 요청드립니다.',
    adminReply: '고객님 안녕하세요! JS WINDOW입니다. 뷰프레임 F-285S(베젤리스) + F-250IS + F-TD140S 조합으로 35평형 상세 견적서와 당일 시공 일정 안내드렸으며, 11월 12일 화요일 오전 10시 무료 방문 실측 일정을 확정해 드렸습니다.',
    isSecret: true
  },
  {
    id: 'post-107',
    title: '부천 중동 꿈마을 삼환아파트 48평 뷰프레임 전체 올교체 및 사다리차 문의',
    author: '김*수',
    location: '경기도 부천시 원미구 중동',
    pyeong: 48,
    buildingType: '아파트',
    date: '2026-11-07',
    status: '실측예약',
    scope: '전체 올교체 (뷰프레임 265S + 230WS 분합문 + 250IS)',
    phoneMasked: '010-82**-94**',
    content: '살고 있는 집이라 가구 보양이 걱정됩니다. 거실 분합문은 뷰프레임 230WS 양방향 핸들로 교체하고 싶습니다.',
    adminReply: '안녕하세요! 거주 중 댁이라도 바닥 롤 보양 및 가구 엠보싱 커버링을 100% 무상 진행하며, 뷰프레임 230WS 광폭단창 및 전체 창호 당일 오후 5시 이전 완공됩니다. 11월 11일 실측 예약 완료되었습니다.',
    isSecret: true
  },
  {
    id: 'post-106',
    title: '안산 고잔동 레이크타운 푸르지오 32평 거주 중 뷰프레임 140S/250S 외창 교체',
    author: '이*진',
    location: '경기도 안산시 단원구 고잔동',
    pyeong: 32,
    buildingType: '아파트',
    date: '2026-11-06',
    status: '견적완료',
    scope: '외부 발코니창 전체 (뷰프레임 140S/250S)',
    phoneMasked: '010-41**-77**',
    content: '외부 발코니창만 먼저 뷰프레임으로 교체하고 싶은데 다중챔버 250S 이중창과 26mm/28mm 로이유리 견적 부탁드립니다.',
    adminReply: 'LX Z:IN 뷰프레임 F-140S / F-250S 및 26~28mm LX글라스 더블로이 복층유리 사양으로 정찰 견적서 전달해 드렸습니다. 카드 무이자 할부 혜택도 함께 적용 가능합니다.',
    isSecret: true
  },
  {
    id: 'post-105',
    title: '안양 평촌 귀인마을 24평 뷰프레임 140S 발코니 단창 및 230WS 분합문 의뢰',
    author: '최*훈',
    location: '경기도 안양시 동안구 평촌동',
    pyeong: 24,
    buildingType: '아파트',
    date: '2026-11-05',
    status: '시공확정',
    scope: '전체 올교체 (140S + 230WS + 130IS)',
    phoneMasked: '010-99**-33**',
    content: '비확장 구조이며 거실 분합문 F-230WS와 주방 F-TD140S 여닫이도어 포함 전체 교체 진행 희망합니다.',
    adminReply: '11월 15일 본사 직영 시공팀 배정 완료되었습니다. Non 실리콘 유리 마감과 깔끔한 시공으로 보답하겠습니다.',
    isSecret: true
  },
  {
    id: 'post-104',
    title: '하남 미사 강변도시 신축 단독주택 뷰프레임 베젤리스 285S & 여닫이창 견적 문의',
    author: '정*우',
    location: '경기도 하남시 망월동',
    pyeong: 58,
    buildingType: '단독주택',
    date: '2026-11-04',
    status: '시공확정',
    scope: '전면 285S 베젤리스 + 270IS + TH60S/SH60S 소형 여닫이창',
    phoneMasked: '010-55**-61**',
    content: '단독주택 외부 ASA 다크브라운 컬러와 계단실 F-TH60S 여닫이창 포함 전체 도면 견적 요청드립니다.',
    adminReply: '도면 검토 완료 후 뷰프레임 285S(베젤리스) 외부 ASA 컬러 + 계단실 F-TH60S/SH60S 조합 견적 발송 및 실측 미팅 완료되었습니다.',
    isSecret: true
  },
  {
    id: 'post-103',
    title: '인천 송도 더샵 퍼스트월드 52평 LX Z:IN 뷰프레임 285S 베젤리스 교체 문의',
    author: '윤*희',
    location: '인천시 연수구 송도동',
    pyeong: 52,
    buildingType: '주상복합',
    date: '2026-11-02',
    status: '견적완료',
    scope: '거실 및 침실 뷰프레임 베젤리스 전창',
    phoneMasked: '010-73**-22**',
    content: '시야가 트이는 초슬림 베젤리스 뷰프레임 285S와 아노다이징 핸들 조합으로 교체 희망합니다.',
    adminReply: '뷰프레임 F-285S(베젤리스) 알루미늄 레일 + 아노다이징 항균 핸들 + 28mm 더블로이 사양 비교 견적서 이메일 발송 완료하였습니다.',
    isSecret: true
  }
];

export const PRODUCTS_DATA: ProductItem[] = [
  {
    id: 'prod-lx-vue-145-265-285',
    name: 'LX Z:IN 뷰프레임 145S / 265S / 285S',
    subName: 'VUE FRAME PREMIUM BALCONY · BEZEL-LESS SERIES',
    category: 'balcony',
    categoryName: '발코니창 · 프리미엄',
    tagline: '베젤리스 디자인과 알루미늄 레일로 완성하는 LX Z:IN 최상위 프리미엄 발코니창',
    description:
      '창틀 프레임이 벽에 가려지는 슬림한 베젤리스 디자인(F-285S)과 부드러운 개폐감의 알루미늄 레일, 은은한 고광택 창틀 내부 소재를 적용한 뷰프레임 프리미엄 라인업입니다. 최대 28mm 유리와 유리 난간대(GH) 옵션을 지원합니다.',
    thickness: '단창 145mm / 이중창 265 · 285mm(베젤리스)',
    glassThickness: '24, 26, 28mm (유리 난간대 옵션 적용)',
    models: ['F-145S', 'F-265S', 'F-285S(베젤리스)'],
    bezelLess: true,
    image: '/assets/lx-vueframe/vue-145s-265s-285s.jpg',
    insulationGrade: '다중챔버 고단열 · 에너지 1등급',
    airTightness: '기밀성 1등급 · 알루미늄 레일',
    keyFeatures: [
      '창틀 프레임이 벽에 가려지는 슬림 베젤리스 디자인 (F-285S)',
      '알루미늄 전면 레일 적용으로 무거운 대형 창짝도 부드러운 개폐',
      '창틀 내부 고광택 소재 및 Non 실리콘 유리 마감 기본 적용',
      '최대 28mm 초단열 복층유리 적용 및 다중챔버 냉기 차단 구조'
    ],
    recommendedFor: '전면·후면 발코니 확장 공간, 한강·시티뷰 조망 특화 아파트, 프리미엄 올수리',
    brandOptions: ['F-145S (단창)', 'F-265S (이중창)', 'F-285S (베젤리스 이중창)']
  },
  {
    id: 'prod-lx-vue-140-250',
    name: 'LX Z:IN 뷰프레임 140S / 250S',
    subName: 'VUE FRAME STANDARD BALCONY WINDOW',
    category: 'balcony',
    categoryName: '발코니창 · 스탠다드',
    tagline: '다중챔버 단열 구조와 Non 실리콘 마감으로 넓고 따뜻한 뷰를 선사하는 발코니창',
    description:
      '창틀 내부에 여러 겹의 공간(다중챔버)이 공기층을 형성하여 외부 냉기 유입을 최소화합니다. 최대 28mm 유리 두께와 Non 실리콘 유리 마감을 기본 적용해 곰팡이 걱정 없이 깨끗하고 넓은 시야를 제공합니다.',
    thickness: '단창 140mm / 이중창 250mm (입면 높이 128mm)',
    glassThickness: '24, 26, 28mm',
    models: ['F-140S', 'F-250S'],
    bezelLess: false,
    image: '/assets/lx-vueframe/vue-140s-250s.jpg',
    insulationGrade: '다중챔버 고단열 · 에너지 1등급',
    airTightness: '기밀성 1등급 · 백색 전면 레일',
    keyFeatures: [
      '다중챔버(Multi-Chamber) 공기층 형성으로 우수한 단열 성능',
      '최대 28mm 고성능 복층유리 적용으로 더욱 따뜻한 실내 유지',
      'Non 실리콘 유리 마감 기본 적용으로 깔끔하고 넓어진 뷰',
      '플랫 스트라이커 · 히든 윈드 클로저 · 플랫 방충배수캡 옵션 지원'
    ],
    recommendedFor: '아파트 전면·후면 발코니(비확장 단창 140S / 확장 이중창 250S), 주택 발코니창',
    brandOptions: ['F-140S (발코니 단창)', 'F-250S (발코니 이중창)']
  },
  {
    id: 'prod-lx-vue-130-250-270-235is',
    name: 'LX Z:IN 뷰프레임 130IS / 250IS / 270IS / 235IS',
    subName: 'VUE FRAME INTERIOR & REAR BALCONY WINDOW',
    category: 'interior',
    categoryName: '일반창 · 실내창',
    tagline: '초슬림 입면 111mm와 베젤리스(270IS) 옵션으로 완성하는 아늑한 침실·실내창',
    description:
      '아파트 실내창과 후면 발코니창, 빌라·주택 실내외창에 최적화된 일반창 라인업입니다. 최대 28mm 유리(F-235IS 최대 26mm)와 Non 실리콘 유리 마감, 베젤리스 디자인(F-270IS)으로 침실의 개방감과 정숙함을 높입니다.',
    thickness: '단창 130mm / 이중창 235 · 250 · 270mm(베젤리스)',
    glassThickness: '22, 24, 26, 28mm (F-235IS 최대 26mm)',
    models: ['F-130IS', 'F-250IS', 'F-235IS', 'F-270IS(베젤리스)'],
    bezelLess: true,
    image: '/assets/lx-vueframe/vue-130is-250is.jpg',
    insulationGrade: '최대 28mm 유리 · 고단열 차음',
    airTightness: '기밀성 1등급 · 슬림 입면 111mm',
    keyFeatures: [
      '입면 높이 111mm(F-235IS 114mm) 초슬림 프레임으로 채광 극대화',
      '베젤리스 디자인 적용 가능 (뷰프레임 F-270IS)',
      '최대 28mm 유리 적용 및 Non 실리콘 유리 마감 기본 적용',
      '12종 내부 컬러 시트 및 항균 핸들(프리마·스쿼마·아노다이징) 매칭'
    ],
    recommendedFor: '아파트 안방·자녀방 실내창, 후면 발코니창, 빌라·단독주택 실내외창',
    brandOptions: ['F-130IS (단창)', 'F-250IS / F-235IS (이중창)', 'F-270IS (베젤리스 이중창)']
  },
  {
    id: 'prod-lx-vue-230ws',
    name: 'LX Z:IN 뷰프레임 230WS (광폭단창)',
    subName: 'VUE FRAME 230WS WIDE SINGLE PARTITION DOOR',
    category: 'interior',
    categoryName: '일반창 · 실내 분합문',
    tagline: '플랫한 창틀과 양방향 핸들로 거실과 발코니를 자연스럽게 연결하는 실내 분합문',
    description:
      '아파트·빌라·주택의 거실과 발코니를 나누는 광폭단창(230mm) 분합문입니다. 플랫한 창틀 디자인과 창짝 하부 틈새를 막아주는 플랫 디자인 마감재, 양방향 핸들을 적용해 인테리어 완성도와 사용 편의성을 모두 잡았습니다.',
    thickness: '광폭단창 230mm (입면 높이 110mm)',
    glassThickness: '24, 26, 28mm',
    models: ['F-230WS'],
    bezelLess: false,
    image: '/assets/lx-vueframe/vue-230ws.jpg',
    insulationGrade: '광폭 230mm 단열 분합문',
    airTightness: '기밀성 1등급 · 양방향 핸들 적용',
    keyFeatures: [
      '플랫한 창틀 디자인으로 발코니와 거실 공간을 매끄럽게 연결',
      '창짝 하부 틈새를 빈틈없이 막아주는 플랫 디자인 마감재 옵션',
      '실내·발코니 어느 쪽에서도 편하게 여닫는 광폭단창 양방향 핸들 적용',
      '최대 28mm 복층유리 및 Non 실리콘 유리 마감 기본 적용'
    ],
    recommendedFor: '비확장 아파트 거실-발코니 분합문, 안방 발코니 분합문, 빌라·주택 분합창',
    brandOptions: ['F-230WS (광폭단창 분합문)']
  },
  {
    id: 'prod-lx-vue-td140s',
    name: 'LX Z:IN 뷰프레임 여닫이도어 (F-TD140S)',
    subName: 'VUE FRAME TURNING DOOR F-TD140S',
    category: 'door',
    categoryName: '여닫이도어 · 터닝도어',
    tagline: '주방·다용도실·발코니 사이 냉기와 소음을 차단하는 미니멀 실내 다용도 출입문',
    description:
      '아파트·빌라·주택의 주방과 세탁실·발코니 출입구에 적용되는 LX Z:IN 뷰프레임 전용 여닫이도어(터닝도어)입니다. 140mm 프레임과 22~24mm 복층유리, Non 실리콘 유리 마감으로 깔끔한 인테리어와 확실한 단열 기밀 성능을 구현합니다.',
    thickness: 'BF 폭 140mm / SF 폭 52mm (입면 높이 153.5mm)',
    glassThickness: '22, 24mm',
    models: ['F-TD140S'],
    bezelLess: false,
    image: '/assets/lx-vueframe/vue-td140s.jpg',
    insulationGrade: '고단열 밀폐 터닝도어',
    airTightness: '기밀성 1등급 · Non 실리콘 마감',
    keyFeatures: [
      'Non 실리콘 유리 마감 적용으로 습기 많은 다용도실도 깔끔하게 유지',
      '주방·세탁실·보일러실의 겨울철 찬바람과 세탁기 소음 효과적 차단',
      '프리마·스쿼마 항균 도어 핸들 및 12종 내부 컬러 시트 맞춤 적용',
      '불투명·미스트 등 프라이버시 단열 복층유리 사양 선택 가능'
    ],
    recommendedFor: '주방-발코니 출입문, 세탁실·다용도실 출입문, 거실 확장부 측면 도어',
    brandOptions: ['F-TD140S (뷰프레임 여닫이도어)']
  },
  {
    id: 'prod-lx-vue-th60s-sh60s',
    name: 'LX Z:IN 뷰프레임 여닫이창 (F-TH60S / F-SH60S)',
    subName: 'VUE FRAME CASEMENT WINDOW F-TH60S · F-SH60S',
    category: 'system',
    categoryName: '여닫이창 · 소형창',
    tagline: '세탁실·계단실·단독주택 소형 개구부에 최적화된 60mm 고기밀 여닫이창',
    description:
      '단독주택, 고급빌라의 소형창 및 아파트 세탁실·계단실, 숙박시설·병원·상가 등에 폭넓게 적용되는 LX Z:IN 뷰프레임 여닫이창입니다. 콤팩트한 60mm 프레임과 Non 실리콘 유리 마감으로 쾌적한 환기와 뛰어난 외관을 제공합니다.',
    thickness: 'BF 폭 60mm / SF 폭 60mm (입면 높이 113.7mm)',
    glassThickness: '22, 24mm',
    models: ['F-SH60S', 'F-TH60S'],
    bezelLess: false,
    image: '/assets/lx-vueframe/vue-th60s-sh60s.jpg',
    insulationGrade: '고단열 소형 여닫이창 (22~24mm)',
    airTightness: '기밀성 1등급 · 백색 레일',
    keyFeatures: [
      '60mm 콤팩트 프레임 설계로 계단실·세탁실·욕실 등 소형 공간 최적화',
      'Non 실리콘 유리 마감 기본 적용으로 깔끔한 유리 경계면 구현',
      '22~24mm 복층유리 적용으로 외풍·소음·결로 방지',
      '단독주택·고급빌라·상가·숙박시설 등 다목적 공간 활용'
    ],
    recommendedFor: '아파트 세탁실·계단실, 단독주택·고급빌라 소형창, 숙박시설·병원·상가',
    brandOptions: ['F-SH60S (여닫이창)', 'F-TH60S (여닫이창)']
  },
  {
    id: 'prod-emax-lowe-glass',
    name: 'LX글라스 e-MAX Club 24~28mm 더블로이 복층유리',
    subName: 'LX E-MAX CLUB HIGH PERFORMANCE LOW-E GLASS',
    category: 'glass',
    categoryName: '고성능 복층유리',
    tagline: 'LX Z:IN 뷰프레임 최대 28mm 규격에 직영 가공 매칭되는 은막 2겹 더블로이 유리',
    description:
      'JS WINDOW 화성 직영 유리공장에서 LX글라스 e-MAX Club 공식 기준에 따라 직접 가공하는 더블로이 복층유리입니다. 뷰프레임 24·26·28mm 규격에 맞춰 아르곤 가스 90% 충진과 G.M.S 일체형 단열간봉·TPS 단열간봉을 적용하여 추가 마진 0원으로 공급합니다.',
    thickness: '24 / 26 / 28mm (뷰프레임 전 모델 정밀 매칭)',
    glassThickness: '24, 26, 28mm 맞춤 제작',
    models: ['24T 로이', '26T 더블로이', '28T 슈퍼더블로이', 'G.M.S 일체형 단열간봉'],
    bezelLess: false,
    image: '/assets/kywindow/assets/spec/double-loe.jpg',
    insulationGrade: '열관류율 0.78 W/m²K (에너지 1등급)',
    airTightness: '결로 방지 TDR 0.18 · 아르곤 90% 충진',
    keyFeatures: [
      '은(Ag) 2회 나노 코팅 더블로이로 여름 태양열 차단 + 겨울 난방열 보존',
      '간봉·부틸·흡습제 6중 복합 일체형 G.M.S 단열간봉(90° 일체 절곡)으로 결로 원천 차단',
      '고순도 아르곤(Ar) 가스 90% 이상 자동 충진 및 수증기·가스 차단 필름으로 수명 극대화',
      '창호&유리공장 동시 보유 논스톱 생산으로 유리 추가 마진 "0" 실현'
    ],
    recommendedFor: 'LX Z:IN 뷰프레임 전 발코니창·실내창·분합문, 고단열 1등급 아파트',
    brandOptions: ['LX글라스 e-MAX Club 26T / 28T 더블로이 · G.M.S 일체형 단열간봉']
  }
];

export const GMS_SPACER_DATA = {
  title: "혁신적인 일체형 단열간봉 'G.M.S' 기술자료",
  subtitle: '간봉, 부틸, 흡습제를 하나로! 우수한 단열 성능과 강력한 결로 방지 효과',
  image: '/assets/aistudio/gms-structure-diagram.png',
  overview: [
    '간봉 + 부틸 + 흡습제를 하나로 결합한 일체형 단열간봉(Glass Multi Swiggle)',
    '기존 알루미늄 간봉 대비 재단 없이 일체형으로 90° 꺾어 열손실 방지를 극대화하여 뛰어난 단열 및 결로 방지 효과 제공',
    '겨울철 냉난방 비용 절감 및 쾌적한 실내 환경 제공'
  ],
  structureDesc: '내측면의 변성 부틸(Butyl) 고무 소재부터 알루미늄 웨이브까지 이어지는 6중 복합 구조',
  layers: [
    { step: '1', name: '이형 알루미늄바' },
    { step: '2', name: '금속이 없는 수증기 장벽' },
    { step: '3', name: '특수 단열 스트립' },
    { step: '4', name: '변성 부틸 고무' },
    { step: '5', name: '흡습제 층' }
  ],
  comparisonRows: [
    {
      label: '소재/구조',
      aluminum: '금속(알루미늄) / 단일단 및 수동조립',
      tps: '열가소성 엘라스토머',
      gms: '6층 일체형 (알루미늄바 + 부틸 + 흡습제)'
    },
    {
      label: '단열성능',
      aluminum: '낮음 (열전도 높음)',
      tps: '우수 (열교 차단)',
      gms: '매우 우수 (복합 단열층)'
    },
    {
      label: '결로방지',
      aluminum: '취약 (이슬 맺힘 발생)',
      tps: '우수',
      gms: '탁월 (이슬점 감소 및 습기 완벽 차단)'
    },
    {
      label: '내구성/수명',
      aluminum: '보통 (부식 및 틈새 발생 가능)',
      tps: '양호 (단열 성능 양호)',
      gms: '매우 우수 (수증기·가스 차단 필름 포함)'
    },
    {
      label: '조립방식',
      aluminum: '수동 복잡 공정 (6~7개 공정)',
      tps: '자동화 필요',
      gms: '자동화 어플리케이터 적용 가능'
    }
  ],
  advantages: [
    {
      title: '탁월한 기밀성 및 가스 보존력',
      desc: '수증기 및 아르곤 가스 침투에 대한 우수한 내성으로 복층유리 수명 극대화'
    },
    {
      title: '우수한 결로 방지',
      desc: '실내외 온도 차로 인한 이슬 맺힘을 원천 차단하여 쾌적한 실내 환경 유지'
    },
    {
      title: '완벽한 밀착 및 내구성',
      desc: '수축·팽창에 강한 특수 단열 스트립과 변성 부틸 고무 적용으로 장기 안정성 확보'
    },
    {
      title: '높은 호환성',
      desc: '일반 복층유리 생산라인 제조사 구분 없이 어디서나 신속하고 편리하게 호환 가능'
    }
  ]
};

export const LX_VUEFRAME_DIMENSIONS = [
  { model: 'F-140S', category: '발코니 단창', bfWidth: '140mm', bfHeight: '60mm', sfWidth: '45mm', sfHeight: '80mm', elevation: '128mm', glass: '24, 26, 28mm', note: '-' },
  { model: 'F-250S', category: '발코니 이중창', bfWidth: '250mm', bfHeight: '60mm', sfWidth: '45mm', sfHeight: '80mm', elevation: '128mm', glass: '24, 26, 28mm', note: '다중챔버' },
  { model: 'F-145S', category: '프리미엄 발코니 단창', bfWidth: '145mm', bfHeight: '60mm', sfWidth: '45mm', sfHeight: '80mm', elevation: '128mm', glass: '24, 26, 28mm', note: '알루미늄 레일' },
  { model: 'F-265S', category: '프리미엄 발코니 이중창', bfWidth: '265mm', bfHeight: '60mm', sfWidth: '45mm', sfHeight: '80mm', elevation: '128mm', glass: '24, 26, 28mm', note: '알루미늄 레일' },
  { model: 'F-285S', category: '프리미엄 베젤리스 이중창', bfWidth: '265mm', bfHeight: '62.5mm', sfWidth: '45mm', sfHeight: '80mm', elevation: '128mm', glass: '24, 26, 28mm', note: '베젤리스(12mm) 포함' },
  { model: 'F-130IS', category: '일반 단창', bfWidth: '130mm', bfHeight: '50mm', sfWidth: '45mm', sfHeight: '73mm', elevation: '111mm', glass: '22~28mm', note: '-' },
  { model: 'F-250IS', category: '일반 이중창', bfWidth: '250mm', bfHeight: '47mm', sfWidth: '45mm', sfHeight: '73mm', elevation: '111mm', glass: '22~28mm', note: '-' },
  { model: 'F-270IS', category: '일반 베젤리스 이중창', bfWidth: '250mm', bfHeight: '49.5mm', sfWidth: '45mm', sfHeight: '73mm', elevation: '111mm', glass: '22~28mm', note: '베젤리스(12mm) 포함' },
  { model: 'F-235IS', category: '일반 이중창', bfWidth: '235mm', bfHeight: '53mm', sfWidth: '42mm', sfHeight: '73mm', elevation: '114mm', glass: '22~26mm', note: '최대 26mm 유리' },
  { model: 'F-230WS', category: '광폭단창 (분합문)', bfWidth: '230mm', bfHeight: '50mm', sfWidth: '45mm', sfHeight: '80mm', elevation: '110mm', glass: '24, 26, 28mm', note: '양방향 핸들' },
  { model: 'F-TD140S', category: '여닫이도어 (터닝도어)', bfWidth: '140mm', bfHeight: '65.5mm', sfWidth: '52mm', sfHeight: '116mm', elevation: '153.5mm', glass: '22, 24mm', note: '실내 다용도 출입문' },
  { model: 'F-SH60S', category: '여닫이창', bfWidth: '60mm', bfHeight: '60mm', sfWidth: '60mm', sfHeight: '82mm', elevation: '113.7mm', glass: '22, 24mm', note: '소형창' },
  { model: 'F-TH60S', category: '여닫이창', bfWidth: '60mm', bfHeight: '60mm', sfWidth: '60mm', sfHeight: '82mm', elevation: '113.7mm', glass: '22, 24mm', note: '소형창' }
];

export const LX_VUEFRAME_HANDLES = [
  {
    id: 'anodizing',
    name: '아노다이징 라인',
    badge: '최고급 알루미늄 · 항균',
    desc: '알루미늄 소재로 제작해 내구성을 높이고, 세련된 광택을 내는 표면처리 기술을 적용한 최고급 핸들 라인입니다.',
    types: ['대형 핸들', '소형 핸들', '꺾임 핸들', '광폭단창 양방향 핸들'],
    colors: ['실버 아노다이징']
  },
  {
    id: 'prima',
    name: '프리마 라인',
    badge: '다이캐스팅 금속 · 항균',
    desc: '이탈리아어로 ‘최고’를 뜻하는 프리마는 전체 실버 색상의 다이캐스팅 금속 재질로 심플한 디자인에 고급스러움을 강조했습니다.',
    types: ['대형 핸들', '소형 핸들', '그립', '포켓', '크리센트', '도어'],
    colors: ['실버']
  },
  {
    id: 'squama',
    name: '스쿼마 라인',
    badge: '유선형 디자인 · Gold/Silver',
    desc: '유선형 디자인과 골드·실버 컬러 옵션으로 인테리어 매칭과 그립 편의성을 한층 강화한 항균 핸들 라인입니다.',
    types: ['수동 핸들', '대형 핸들', '소형 핸들', '그립', '포켓', '크리센트', '도어'],
    colors: ['Gold', 'Silver']
  }
];

export const LX_VUEFRAME_COLOR_SHEETS = {
  interior: [
    { name: '퓨어 화이트', eng: 'Pure White', code: 'WAP97', hex: '#F7F8F9', group: '화이트톤' },
    { name: '스노우 화이트', eng: 'Snow White', code: 'WAQ76', hex: '#EFF1F3', group: '화이트톤' },
    { name: '크림 화이트', eng: 'Cream White', code: 'WAR89', hex: '#F3EFE6', group: '화이트톤' },
    { name: '모노 화이트', eng: 'Mono White', code: 'WAU51', hex: '#E5E7E9', group: '화이트톤' },
    { name: '크리미', eng: 'Creamy', code: 'N0904', hex: '#E3D5C1', group: '우드·베이지' },
    { name: '워시 베이지', eng: 'Wash Beige', code: 'AJ104', hex: '#D3C7B6', group: '우드·베이지' },
    { name: '라이트 베이지', eng: 'Light Beige', code: 'NCBS2', hex: '#C6B39A', group: '우드·베이지' },
    { name: '크레마', eng: 'Crema', code: 'N0903', hex: '#B9A389', group: '우드·베이지' },
    { name: '내추럴 오크', eng: 'Natural Oak', code: 'N0901', hex: '#9D7F5E', group: '우드·베이지' },
    { name: '모던 그레이', eng: 'Modern Gray', code: 'KAFM8', hex: '#777B7E', group: '모던 다크' },
    { name: '모던 블랙', eng: 'Modern Black', code: 'KDB86', hex: '#2B2D2F', group: '모던 다크' },
    { name: '어반 그레이', eng: 'Urban Gray', code: 'KAEC4', hex: '#585A5C', group: '모던 다크' }
  ],
  exterior: [
    { name: '화이트 (기본)', code: 'WHITE', hex: '#F8FAFC', desc: '깔끔하고 정돈된 기본 외장 컬러' },
    { name: 'ASA 다크브라운', code: 'D/Brown (ASA)', hex: '#4B443E', desc: '충격·여름철 고온·스크래치에 강한 고내후성 ASA 외장 컬러' }
  ]
};

export const LX_VUEFRAME_DETAILS = [
  { title: 'Non 실리콘 유리 마감', badge: '전 모델 기본 적용', desc: '실리콘 없이 깔끔하게 마감해 곰팡이 걱정을 줄이고 더 넓고 깨끗한 뷰를 구현합니다.' },
  { title: '플랫 스트라이커', badge: '선택 옵션', desc: '프레임과 일체화된 심플하고 미니멀한 플랫 디자인 잠금 체결구입니다.' },
  { title: '플랫 디자인 마감재', badge: '선택 옵션', desc: '창짝 하부 틈새를 깔끔하게 막아 외풍과 먼지 유입을 줄이고 외관을 정돈합니다.' },
  { title: '플랫 방충배수캡', badge: '선택 옵션', desc: '빗물 배수는 원활하게 유지하면서 배수구를 통한 외부 벌레 유입을 줄여줍니다.' },
  { title: '히든 안전 스토퍼', badge: '선택 옵션', desc: '내부에서 보이지 않게 숨겨져 디자인을 해치지 않으면서 핸들 파손을 방지합니다.' },
  { title: '히든 윈드 클로저', badge: '선택 옵션', desc: '창짝 사이에 숨겨져 작은 틈새로 들어오는 외풍까지 빈틈없이 차단합니다.' }
];

export const LX_ZIN_AWARDS = [
  { year: '2026', title: '한국산업의 브랜드 파워(K-BPI)', detail: '창호 부문 최다 1위 (20회)', org: '한국능률협회컨설팅' },
  { year: '2025', title: '국가고객만족도(NCSI)', detail: '창호 부문 1위', org: '한국생산성본부' },
  { year: '2025', title: '한국산업의 고객만족도(KCSI)', detail: '가정용 건축자재 부문 5년 연속 1위', org: '한국능률협회컨설팅' },
  { year: '2025', title: '대한민국 올해의 녹색상품', detail: '소비자가 직접 뽑은 인기상 (뷰프레임)', org: '(사)한국녹색구매네트워크' }
];

export const GALLERY_PROJECTS: GalleryProject[] = [
  {
    id: 'proj-01',
    title: '시흥 배곧 호반써밋플레이스 35평 LX Z:IN 뷰프레임 285S(베젤리스) 전체 교체',
    category: 'apartment',
    categoryLabel: '아파트',
    location: '경기도 시흥시 배곧동',
    buildingType: '대단지 신도시 아파트',
    pyeong: 35,
    completedDate: '2026.03',
    duration: '원데이 당일 완공 (8시간)',
    brand: 'LX Z:IN 뷰프레임 285S/265S 프리미엄',
    productType: '뷰프레임 F-285S(베젤리스) + F-250IS + F-TD140S',
    glassSpec: '28mm LX글라스 e-MAX 더블로이 + 아르곤가스 + TPS 간봉',
    energyRating: '에너지소비효율 1등급',
    image: '/assets/lx-vueframe/vue-145s-265s-285s.jpg',
    beforeImageTitle: '시공 전 노후 16mm 알루미늄 샤시 (외풍·결로 심각)',
    afterImageTitle: '시공 후 LX Z:IN 뷰프레임 F-285S 베젤리스 이중창',
    beforeDesc: '입주 후 오랜 기간 경과로 모헤어가 삭아 겨울철 황소바람이 유입되고 창틀 하부에 결로 곰팡이가 심각했던 현장입니다.',
    afterDesc: '화성 직영 공장에서 정밀 제작한 뷰프레임 285S(베젤리스)와 28mm 더블로이 유리로 교체하여 넓은 조망과 완벽한 단열·차음(38dB 감쇄)을 완성했습니다.',
    specs: {
      livingBalcony: 'LX Z:IN 뷰프레임 F-285S 베젤리스 이중창 (28mm 더블로이)',
      bedRoom: 'LX Z:IN 뷰프레임 F-250IS 실내 이중창 (퓨어 화이트)',
      kitchen: 'LX Z:IN 뷰프레임 여닫이도어 F-TD140S (24mm 미스트)',
      specialFeature: '거주 중 100% 가구 바닥 무상 보양 후 오후 5시 시공 완료 · 알루미늄 레일 적용'
    },
    review: {
      author: '박*현 고객님',
      rating: 5,
      comment: '화성 직영 공장을 운영하는 곳이라 믿고 맡겼는데, 베젤리스 뷰프레임으로 바꾸니 거실이 훨씬 넓어 보이고 한겨울에도 외풍 없이 훈훈합니다.'
    },
    accentColor: '#004b97'
  },
  {
    id: 'proj-02',
    title: '부천 중동 꿈마을 삼환 48평 뷰프레임 265S & 230WS 광폭분합문 올교체',
    category: 'apartment',
    categoryLabel: '아파트',
    location: '경기도 부천시 원미구 중동',
    buildingType: '대형 평형 아파트',
    pyeong: 48,
    completedDate: '2026.02',
    duration: '원데이 당일 완공 (고층 사다리차 양중)',
    brand: 'LX Z:IN 뷰프레임 265S & 230WS',
    productType: '뷰프레임 F-265S + F-230WS(광폭단창) + F-TD140S',
    glassSpec: '26~28mm LX글라스 더블로이 아르곤 복층유리',
    energyRating: '에너지소비효율 1등급',
    image: '/assets/lx-vueframe/vue-230ws.jpg',
    beforeImageTitle: '기존 20년 된 노후 창호 (창틀 처짐 및 개폐 불량)',
    afterImageTitle: '크림 화이트 컬러 LX Z:IN 뷰프레임 230WS & 265S 완공',
    beforeDesc: '오랜 세월로 창틀이 처져 문이 뻑뻑하게 닫히지 않고 도로변 소음 유입이 심했던 현장입니다.',
    afterDesc: '알루미늄 레일 적용 뷰프레임 265S와 양방향 핸들 F-230WS 분합문, 초밀도 우레탄폼 충진으로 도서관처럼 조용하고 부드러운 개폐를 실현했습니다.',
    specs: {
      livingBalcony: 'LX Z:IN 뷰프레임 F-265S (알루미늄 레일 · 아노다이징 핸들)',
      bedRoom: 'LX Z:IN 뷰프레임 F-270IS 베젤리스 실내 이중창',
      kitchen: 'LX Z:IN 뷰프레임 F-230WS 분합문 & F-TD140S 여닫이도어',
      specialFeature: '거주 중 100% 가구 바닥 무상 보양 후 오후 5시 당일 완공'
    },
    review: {
      author: '김*수 고객님',
      rating: 5,
      comment: '창호와 유리 공장을 함께 운영해서 견적이 합리적이었고, Non 실리콘 마감이라 창틀이 너무 깔끔합니다. 정품 라벨과 보증서까지 꼼꼼히 챙겨주셨어요.'
    },
    accentColor: '#0c3875'
  },
  {
    id: 'proj-03',
    title: '하남 미사 강변도시 신축 단독주택 뷰프레임 285S(ASA) & 여닫이창(TH60S) 시공',
    category: 'system',
    categoryLabel: '단독주택·여닫이',
    location: '경기도 하남시 망월동',
    buildingType: '단독주택 2층 단독형',
    pyeong: 65,
    completedDate: '2026.01',
    duration: '정밀 2일 시공',
    brand: 'LX Z:IN 뷰프레임 285S & 여닫이창',
    productType: '뷰프레임 F-285S(외부 ASA D/Brown) + F-TH60S/SH60S 여닫이창',
    glassSpec: '28mm LX글라스 슈퍼더블로이 + TPS 단열간봉',
    energyRating: '에너지소비효율 1등급',
    image: '/assets/lx-vueframe/vue-th60s-sh60s.jpg',
    beforeImageTitle: '신축 골조 단계',
    afterImageTitle: '외부 ASA 다크브라운 LX Z:IN 뷰프레임 & 계단실 여닫이창 완공',
    beforeDesc: '단독주택 외관과 어울리는 고급 다크브라운 외장과 계단실·다용도실 소형 환기창까지 통일감 있는 고단열 시공을 원하신 건축주 현장입니다.',
    afterDesc: '외부 고내후성 ASA(D/Brown) 컬러 뷰프레임 285S와 계단실 F-TH60S/SH60S 여닫이창 조합으로 세련된 외관과 완벽한 단열 기밀성을 완성했습니다.',
    specs: {
      livingBalcony: 'LX Z:IN 뷰프레임 F-285S 베젤리스 (외부 ASA D/Brown)',
      bedRoom: 'LX Z:IN 뷰프레임 F-270IS + 계단실 F-TH60S/SH60S 여닫이창',
      kitchen: 'LX Z:IN 뷰프레임 F-TD140S 여닫이도어 (내추럴 오크 시트)',
      specialFeature: '히든 윈드 클로저 · 플랫 방충배수캡 전창 풀옵션 기밀 시공'
    },
    review: {
      author: '이*우 건축주님',
      rating: 5,
      comment: '외부 ASA 컬러가 주택 외벽과 완벽히 어우러지고 계단실 여닫이창 마감까지 군더더기가 없습니다. 영하 날씨에도 유리 표면에 냉기가 느껴지지 않아요.'
    },
    accentColor: '#334155'
  },
  {
    id: 'proj-04',
    title: '안산 고잔 푸르지오 32평 뷰프레임 140S/250S 발코니 확장 단열 이중창 올교체',
    category: 'apartment',
    categoryLabel: '아파트',
    location: '경기도 안산시 단원구 고잔동',
    buildingType: '계단식 아파트',
    pyeong: 32,
    completedDate: '2026.02',
    duration: '원데이 당일 완공',
    brand: 'LX Z:IN 뷰프레임 140S/250S 스탠다드',
    productType: '뷰프레임 F-250S 이중창 + F-140S 단창 + F-250IS',
    glassSpec: '26mm LX글라스 더블로이 + TPS 단열간봉',
    energyRating: '에너지소비효율 1등급',
    image: '/assets/lx-vueframe/vue-140s-250s.jpg',
    beforeImageTitle: '시공 전 결로로 인한 곰팡이와 낡은 실리콘',
    afterImageTitle: 'Non 실리콘 마감 LX Z:IN 뷰프레임 250S 다중챔버 이중창',
    beforeDesc: '확장된 거실 부위의 단열 부족으로 겨울마다 바닥에 냉기가 돌고 유리창과 실리콘에 결로 곰팡이가 생기던 곳입니다.',
    afterDesc: '다중챔버 구조 뷰프레임 F-250S와 26mm TPS 단열간봉 더블로이 유리로 교체 후 결로 제로 및 실내 체감 온도가 확연히 상승했습니다.',
    specs: {
      livingBalcony: 'LX Z:IN 뷰프레임 F-250S 확장형 발코니 이중창',
      bedRoom: 'LX Z:IN 뷰프레임 F-250IS 실내 이중창 (스노우 화이트)',
      kitchen: 'LX Z:IN 뷰프레임 여닫이도어 F-TD140S',
      specialFeature: '살고 있는 집 가구 풀 보양 후 당일 17시 이전 완공 · Non 실리콘 마감'
    },
    review: {
      author: '정*아 고객님',
      rating: 5,
      comment: '먼지 날릴까 봐 정말 걱정했는데 보양 비닐을 방마다 쳐주셔서 살림살이에 먼지 하나 안 묻었습니다. Non 실리콘 유리 마감이라 곰팡이 걱정이 없어 최고예요.'
    },
    accentColor: '#0284c7'
  }
];

export const FAQS_DATA: FAQItem[] = [
  {
    question: '주식회사 제이에스 윈도우는 LX Z:IN 창호 · LX글라스 공식 인증 정품 업체인가요?',
    answer: '네, 맞습니다! JS WINDOW는 LX Z:IN 창호(뷰프레임 정품)와 LX글라스(e-MAX Club) 본사의 엄격한 설비 및 품질 심사를 통과한 공식 인증 창호·유리 가공 전문 기업입니다. 모든 뷰프레임 프로파일, 보강재, 항균 핸들, 복층유리까지 100% 정품 자재만을 사용하며 정품 인증 라벨이 부착되어 출하됩니다.',
    category: 'A/S보증'
  },
  {
    question: '창호와 복층유리를 직영 공장에서 직접 제작하나요?',
    answer: '네! 일반 인테리어 업체나 대리점과 달리, JS WINDOW는 경기도 화성에 1,500평 규모의 창호·복층유리 자동화 직영 공장을 동시에 가동하고 있습니다. CNC 4축 정밀 절단, 4포인트 열융착 및 TPS 아르곤 복층유리 라인을 자체 보유하여 창호&유리 추가 마진 "0"의 투명한 공장 직영가로 공급합니다.',
    category: '시공/공정'
  },
  {
    question: '살고 있는 집(거주 중)에서도 원데이(1일) 시공이 가능한가요?',
    answer: '네, 가능합니다! 시공 세대의 75% 이상이 거주 중 교체입니다. 시공 전 바닥 롤 보양재와 가구 엠보싱 커버링 비닐로 집안 전체를 철저히 보양합니다. 아침 8시 시작하여 철거 ➔ 수평 안착 ➔ 단열폼 충진 ➔ 마감 ➔ 클린 청소까지 당일 저녁 6시 이전에 완료되어 당일 저녁부터 정상적인 일상생활이 가능합니다.',
    category: '시공/공정'
  },
  {
    question: '뷰프레임 140S/250S와 145S/265S/285S(베젤리스)의 차이는 무엇인가요?',
    answer: '두 라인업 모두 다중챔버 단열 구조, 최대 28mm 유리, Non 실리콘 유리 마감을 기본 제공합니다. 프리미엄 라인인 145S/265S/285S는 여기에 부드러운 개폐감의 알루미늄 전면 레일과 창틀 내부 고광택 소재가 추가되며, F-285S 모델은 창틀 프레임이 벽에 가려져 시야가 더욱 넓어지는 베젤리스 디자인을 적용할 수 있습니다.',
    category: '자재/단열'
  },
  {
    question: '온라인 견적 문의 후 무료 방문 실측은 어떻게 진행되나요?',
    answer: '온라인 견적문의 또는 무료 실측 신청서를 작성해 주시면 30분 이내에 본사 전담 실측 팀장이 유선 연락을 드립니다. 고객님께서 원하시는 일정(주말 포함)에 맞춰 레이저 수평 수직 측정기를 지참하여 무상 방문 실측 및 현장 맞춤 확정 견적서를 당일 제공해 드립니다. 출장비나 실측비는 일체 무료입니다.',
    category: '견적/비용'
  },
  {
    question: 'A/S 품질 보증 기간과 사후 관리 제도는 어떻게 되나요?',
    answer: 'JS WINDOW는 직영 공장이 보증하는 공식 10년 품질보증서를 발급합니다. 창호 프로파일 변형, 항균 핸들 및 구동 하드웨어, 복층유리 내부 결로 습기 발생 등에 대해 접수 시 48시간 이내 직영 A/S 전문 기사가 방문하여 신속 무상 조치해 드립니다.',
    category: 'A/S보증'
  }
];

export const TRANSPARENT_PRICE_PLANS = [
  {
    id: '24p',
    pyeong: 24,
    label: '24평형 아파트',
    sublabel: '방 2~3 · 앞·뒤 발코니 기준',
    allRange: '810만 ~ 1,102만',
    externalRange: '527만 ~ 716만',
    duration: '원데이 1일 완공',
    popular: false,
    includes: ['LX Z:IN 뷰프레임 F-140S/250S 정품', '26T 더블로이 + TPS 단열간봉', 'Non 실리콘 마감 · 철거·양중 포함']
  },
  {
    id: '32p',
    pyeong: 32,
    label: '32평형 아파트',
    sublabel: '방 3 · 거실 확장/비확장 기준',
    allRange: '1,050만 ~ 1,404만',
    externalRange: '683만 ~ 913만',
    duration: '원데이 1일 완공',
    popular: true,
    includes: ['LX Z:IN 뷰프레임 F-250S/265S + F-250IS', '26~28T 더블로이 + TPS 단열간봉', '항균 핸들 · 철거·양중·보양 포함']
  },
  {
    id: '38p',
    pyeong: 38,
    label: '38평형 아파트',
    sublabel: '방 3~4 · 대형 거실창 기준',
    allRange: '1,230만 ~ 1,631만',
    externalRange: '800만 ~ 1,060만',
    duration: '1일 완공 (2팀 투입)',
    popular: false,
    includes: ['LX Z:IN 뷰프레임 F-265S/285S(베젤리스)', '28T 더블로이 + 알루미늄 레일', 'F-TD140S 여닫이도어 · 풀 보양 포함']
  },
  {
    id: '48p',
    pyeong: 48,
    label: '48평형 이상',
    sublabel: '대형 평형 · 4Bay/타워형 기준',
    allRange: '1,450만 ~ 2,009만',
    externalRange: '943만 ~ 1,306만',
    duration: '1~2일 책임 시공',
    popular: false,
    includes: ['LX Z:IN 뷰프레임 F-285S(베젤리스) + F-230WS', '28T 슈퍼더블로이 1등급 직영 가공', '아노다이징 핸들 · 사다리차·폐기물 올포함']
  }
];

export const FRAME_SPECS_LIST = [
  { space: '전면 발코니 (비확장)', spec: 'LX 뷰프레임 F-140S · F-145S (단창)' },
  { space: '전면 발코니 (확장)', spec: 'LX 뷰프레임 F-250S · F-265S · F-285S(베젤리스)' },
  { space: '후면 발코니 (확장)', spec: 'LX 뷰프레임 F-250S·265S·285S / 250IS·270IS' },
  { space: '실내창 (안방·침실)', spec: 'LX 뷰프레임 F-130IS · F-250IS/235IS · F-270IS' },
  { space: '실내 분합문 (거실)', spec: 'LX 뷰프레임 F-230WS (광폭단창 · 양방향 핸들)' },
  { space: '실내 도어 (주방·다용도실)', spec: 'LX 뷰프레임 여닫이도어 F-TD140S' },
  { space: '세탁실 · 계단실 · 소형창', spec: 'LX 뷰프레임 여닫이창 F-TH60S · F-SH60S' }
];

export const CUSTOMER_REVIEWS = [
  {
    id: 'rev-1',
    initial: '김',
    author: '김**',
    meta: '6일 전 · 32평 아파트 뷰프레임 전체 교체',
    rating: '5.0',
    content:
      '구축 아파트로 이사하기 전 기존 알루미늄 창을 철거하고 LX Z:IN 뷰프레임 정품 창호로 시공했습니다. Non 실리콘 마감이라 곰팡이 걱정이 없고 추가금 없는 투명한 원데이 시공이 매우 만족스러웠습니다.',
    tags: ['가격 대비 만족스러워요', '약속 시간을 잘 지켜요', '마감이 깔끔해요']
  },
  {
    id: 'rev-2',
    initial: '박',
    author: '박**',
    meta: '1주 전 · 34평 거실 확장형 285S 베젤리스',
    rating: '5.0',
    content:
      '처음 레이저 실측 때부터 사진과 치수를 꼼꼼하게 체크해 주셨고, 확장된 거실에 뷰프레임 285S 베젤리스와 28mm 더블로이 조합을 정확히 추천해 주셨습니다. 프레임이 슬림해 시야가 탁 트이고 도로 소음이 확 줄었습니다.',
    tags: ['결과물 완성도가 높아요', '상담이 자세해요', '요청사항을 정확히 반영해요']
  },
  {
    id: 'rev-3',
    initial: '이',
    author: '이**',
    meta: '2주 전 · 거주 중 25평 원데이 시공',
    rating: '5.0',
    content:
      '19년 된 아파트라 비바람이 치면 흔들리고 외풍이 심했는데, 거주 중 공사임에도 가구와 바닥 보양을 빈틈없이 해주시고 뷰프레임 250S와 230WS 분합문까지 당일 저녁 바로 생활할 수 있게 완벽 마무리해 주셨습니다.',
    tags: ['보양·청소가 꼼꼼해요', '작업 속도가 빨라요', '응대가 친절해요']
  },
  {
    id: 'rev-4',
    initial: '정',
    author: '정**',
    meta: '1달 전 · 48평 아파트 265S·250IS 교체',
    rating: '5.0',
    content:
      '화성 창호&유리 직영공장에서 직접 제작한다기에 비교 견적 후 선택했습니다. 알루미늄 레일이 적용된 265S가 정말 부드럽게 열리고, 정품 라벨과 10년 품질보증서까지 확실히 발급해 주셔서 믿음이 갔습니다.',
    tags: ['정품 자재로 믿을 수 있어요', '가격 대비 만족스러워요', 'A/S 보증이 확실해요']
  },
  {
    id: 'rev-5',
    initial: '최',
    author: '최**',
    meta: '1달 전 · 38평 주상복합 뷰프레임 교체',
    rating: '5.0',
    content:
      '평형별 정찰 견적을 미리 확인하고 실측 상담을 받으니 훨씬 이해가 빨랐습니다. 아노다이징 항균 핸들 그립감도 고급스럽고, 플랫 방충배수캡과 히든 윈드 클로저 디테일까지 완벽합니다.',
    tags: ['디테일 마감이 예술이에요', '경험과 노하우가 많아요', '응답이 빨라요']
  },
  {
    id: 'rev-6',
    initial: '윤',
    author: '윤**',
    meta: '2달 전 · 단독주택 뷰프레임 ASA & 여닫이창',
    rating: '5.0',
    content:
      '겨울철 결로 때문에 곰팡이가 늘 고민이었는데 뷰프레임 다중챔버 프레임과 28mm TPS 더블로이 유리 적용 후 결로가 싹 사라졌습니다. 외부 ASA 다크브라운 컬러도 고급스럽고 사후 점검까지 챙겨주셔서 추천했습니다.',
    tags: ['단열·결로 효과가 뛰어나요', 'A/S를 잘해줘요', '상담이 자세해요']
  }
];

export const WARRANTY_POLICY = {
  items: [
    { part: 'LX 정품 PVC 창틀·창짝 프로파일 변형 및 변색', period: '최대 10년', note: '정상 사용 환경 기준' },
    { part: 'LX글라스 복층유리 내부 결로 및 습기 발생', period: '최대 10년', note: 'TPS 단열간봉 직영 가공품' },
    { part: '시공 부위 우레탄 충진·실리콘 코킹 누수', period: '최대 5년', note: '본사 정규직 시공팀 책임 처리' },
    { part: '오토락 핸들·롤러·모헤어·방충망 등 구동 부자재', period: '2년 무상', note: '소모성 부품 기간 경과 후 실비 교체' }
  ],
  exclusions: [
    '천재지변(태풍·지진·화재 등) 및 건물 구조체 균열로 인한 파손·누수',
    '고객 부주의에 의한 유리 파손, 무리한 충격 또는 임의 개조·분해',
    '실내 습도 과다 및 환기 부족으로 유리 외부 표면에 발생하는 일시적 생활 결로',
    'JS WINDOW 본사 정식 계약 및 정품 인증 라벨이 확인되지 않는 현장'
  ]
};

