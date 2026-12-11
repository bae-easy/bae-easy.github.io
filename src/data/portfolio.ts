// 사이트의 모든 내용은 이 파일에서 수정합니다.

const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

/** 기술 이름 → 아이콘 경로. 없는 기술은 글자 배지로 표시됩니다. */
export const ICONS: Record<string, string> = {
  Java: `${DEVICON}/java/java-original.svg`,
  "Spring Boot": `${DEVICON}/spring/spring-original.svg`,
  "Spring Cloud": `${DEVICON}/spring/spring-original.svg`,
  "C#": `${DEVICON}/csharp/csharp-original.svg`,
  ".NET": `${DEVICON}/dotnetcore/dotnetcore-original.svg`,
  React: `${DEVICON}/react/react-original.svg`,
  TypeScript: `${DEVICON}/typescript/typescript-original.svg`,
  JavaScript: `${DEVICON}/javascript/javascript-original.svg`,
  Flutter: `${DEVICON}/flutter/flutter-original.svg`,
  Android: `${DEVICON}/android/android-original.svg`,
  PostgreSQL: `${DEVICON}/postgresql/postgresql-original.svg`,
  "MS-SQL": `${DEVICON}/microsoftsqlserver/microsoftsqlserver-original.svg`,
  Redis: `${DEVICON}/redis/redis-original.svg`,
  Kafka: `${DEVICON}/apachekafka/apachekafka-original.svg`,
  Elasticsearch: `${DEVICON}/elasticsearch/elasticsearch-original.svg`,
  AWS: `${DEVICON}/amazonwebservices/amazonwebservices-original.svg`,
  Vault: `${DEVICON}/vault/vault-original.svg`,
  Docker: `${DEVICON}/docker/docker-original.svg`,
  Grafana: `${DEVICON}/grafana/grafana-original.svg`,
  Prometheus: `${DEVICON}/prometheus/prometheus-original.svg`,
  Git: `${DEVICON}/git/git-original.svg`,
  GitHub: `${DEVICON}/github/github-original.svg`,
  "C/C++": `${DEVICON}/cplusplus/cplusplus-original.svg`,
  Python: `${DEVICON}/python/python-original.svg`,
  OpenGL: `${DEVICON}/opengl/opengl-original.svg`,
  Unity: `${DEVICON}/unity/unity-original.svg`,
};

export const profile = {
  name: "Bae Hee Ji",
  nameKo: "배희지",
  initials: "HJ",
  role: "Full-Stack Developer",
  slogan: "유치원부터 개근, 꾸준함을 바탕으로 쌓아왔습니다.",
  intro: [
    "화면부터 데이터까지, 서비스의 전 과정을 이해하는 풀스택 개발자 배희지입니다.",
    "2년 10개월간 모바일 앱·서버와 기업용 ERP/MES를 개발하며 UI부터 API, SQL 최적화, 레거시 마이그레이션까지 맡아 왔고, 최근에는 50개 서비스 규모의 MSA 퀵 이커머스 PMart에서 인증·게이트웨이 플랫폼과 커머스·주문·결제를 설계했습니다.",
  ],
  email: "bhj0310@gmail.com",
  github: "https://github.com/bae-easy",
  blog: "https://waydd.tistory.com/",
};

export const skills: { category: string; items: string[] }[] = [
  { category: "Backend", items: ["Java", "Spring Boot", "Spring Cloud", "C#", ".NET"] },
  { category: "Frontend / App", items: ["React", "TypeScript", "JavaScript", "Flutter", "Android", "DevExpress"] },
  { category: "Database / Messaging", items: ["PostgreSQL", "MS-SQL", "Redis", "Kafka", "Elasticsearch"] },
  { category: "Infra / DevOps", items: ["AWS", "Docker", "Keycloak", "Vault", "Prometheus", "Grafana", "Git", "GitHub"] },
  { category: "AI", items: ["RAG", "Ollama"] },
  { category: "Etc", items: ["C/C++", "Python", "OpenGL", "Unity", "TCP/UDP"] },
];

export type Project = {
  title: string;
  subtitle: string;
  period: string;
  kind: "실무" | "교육과정" | "개인" | "학부";
  team: string;
  featured?: boolean;
  summary: string;
  highlights: string[];
  role?: string[];
  stack: string[];
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    title: "PMart",
    subtitle: "동네 MFC 기반 퀵 이커머스",
    period: "2026.10 – 2026.12 (6주)",
    kind: "교육과정",
    team: "6인 팀 · 동성인재개발교육원 최종 프로젝트",
    featured: true,
    summary:
      "우리 동네 MFC 재고로 주문받아 라이더가 바로 배달하는 퀵 이커머스. 결제 → MFC 피킹·포장 → 라이더 QR 픽업 → 실시간 위치 → 배달 완료까지 전 과정을 구현했습니다.",
    highlights: [
      "업무 서비스 50개 MSA · API 규격 61개 · 이벤트 231종 · ADR 106개",
      "API Gateway + Kafka 이벤트(outbox · Debezium), 서비스별 PostgreSQL, 사가 패턴 주문 처리",
      "OpenAPI 우선 설계 → 서버·클라이언트 코드 생성",
      "부하 테스트: 동시 사용자 300명, 오류 0%, p95 72ms",
    ],
    role: [
      "플랫폼: 로그인·인증(Keycloak SSO, Google·카카오·네이버 로그인), 인사, 승인, API 게이트웨이, 공통 라이브러리, LAN 배포",
      "커머스 · 주문 · 결제(토스페이먼츠) · 검색(Elasticsearch) 서비스",
      "고객 앱(Flutter), 로그인·세션 공통 코드",
      "AI 상담 RAG: 운영자·고객 상담, 지식 색인과 평가 (공동)",
    ],
    stack: ["Java", "Spring Boot", "Spring Cloud", "Kafka", "PostgreSQL", "Redis", "Elasticsearch", "Keycloak", "Flutter", "React", "TypeScript", "Docker"],
    links: [{ label: "GitHub", href: "https://github.com/code-and-pick" }],
  },
  {
    title: "재고 조회 성능 개선",
    subtitle: "ERP/MES 트러블슈팅 · 비트정보기술",
    period: "2022.01 – 2024.04",
    kind: "실무",
    team: "비트정보기술",
    summary: "품목 코드 기준 재고 조회가 5초 이상 걸리던 문제를 실행 계획 분석으로 해결했습니다.",
    highlights: [
      "테이블마다 다른 품목코드 자료형 → 암시적 형변환으로 인덱스 미사용 발견",
      "자료형 통일 + 커버링 인덱스 설계로 추가 조회 제거",
      "품목별 요약 테이블을 입출고 트랜잭션 안에서 함께 갱신",
      "5초 이상 → 0.5초 이내, 데이터가 늘어도 일정한 성능",
    ],
    stack: ["MS-SQL", "C#", ".NET"],
  },
  {
    title: "자동업데이트 · 출고관리",
    subtitle: "산업용 관리 시스템 · 비트정보기술",
    period: "2022.01 – 2024.04",
    kind: "실무",
    team: "비트정보기술 · 마이그레이션 2인",
    summary: "산업용 관리 시스템의 자동 업데이트와 출고 관리 기능을 개선했습니다.",
    highlights: [
      "VB → C# / DevExpress 마이그레이션",
      "변경 파일만 패치, 일부 실패 시 전체 무효 처리, 네트워크 속도 기반 버퍼",
      "USB DLL 연동 경광등 제어 출고 시스템 → 데이터 유실 0%",
      "Crystal Report → XtraReport 전환, Bulk Insert로 엑셀 업로드 개선",
    ],
    stack: ["C#", ".NET", "DevExpress", "MS-SQL"],
  },
  {
    title: "장비 모니터링 앱",
    subtitle: "제조 장비 실시간 모니터링 · 포커스인포",
    period: "2021.07 – 2021.09",
    kind: "실무",
    team: "포커스인포 · 3인 팀 (앱 담당)",
    summary: "제조업체 장비 상태를 실시간으로 모니터링·제어하는 안드로이드 앱.",
    highlights: [
      "TCP 소켓 전문 송수신과 실시간 데이터 동기화",
      "비동기 네트워크 처리, 자동 재연결, 장비 미연결 경고 알람",
      "RecyclerView 장비 목록과 개별 설정 UI, 상태별 색상 표시",
    ],
    stack: ["Android", "Java", "TCP/UDP"],
  },
  {
    title: "매출 이상치 탐지 · 분석",
    subtitle: "개인 프로젝트",
    period: "2024.12 – 2025.02",
    kind: "개인",
    team: "1인 개발",
    summary: "매출 데이터의 이상치를 주기적으로 탐지하고 관리·분석하는 데스크톱 프로그램.",
    highlights: [
      "IQR · Z-score에 사용자 임계값을 우선 적용하는 탐지 로직",
      "SqlBulkCopy 트랜잭션 대량 삽입, 인덱스 + TTL 캐싱으로 조회 최적화",
      "이상치 수동 정정과 변경 이력 반영, 패턴 분석 차트",
    ],
    stack: ["C#", ".NET", "DevExpress", "MS-SQL"],
  },
  {
    title: "대전 슈팅 게임",
    subtitle: "TCP/UDP 멀티플레이 · 학부 과제",
    period: "2019.03 – 2019.06",
    kind: "학부",
    team: "개인 과제",
    summary: "C++/OpenGL 환경에서 서버-클라이언트 1:1 대전 슈팅 게임을 구현했습니다.",
    highlights: [
      "총알은 클라이언트에서 계산, 발사 정보만 전송해 네트워크 부하 감소",
      "아이템 등장 위치·상태까지 양쪽 동기화",
      "회고: UDP 위치 보정의 한계 → 키 입력 시점 TCP 보정 방식 제안",
    ],
    stack: ["C/C++", "OpenGL", "TCP/UDP"],
  },
];

export type TimelineItem = {
  title: string;
  org: string;
  orgHref?: string;
  titleHref?: string;
  period: string;
  details?: string[];
};

export const education: TimelineItem[] = [
  {
    title: "클라우드 AI기반 마이크로서비스 풀스택(리액트/자바) 개발",
    titleHref:
      "https://www.work24.go.kr/hr/a/a/3100/selectTracseDetl.do?tracseId=AIG20250000501497&tracseTme=2&cstmConsTme=&crseTracseSe=C0061&trainstCstmrId=&tracseReqstsCd=&focusId=",
    org: "동성인재개발교육원",
    orgHref: "https://www.dshrd.or.kr/",
    period: "2026.05 – 2026.12",
    details: [
      "K-디지털 트레이닝 · 1,070시간",
      "React, Java · Spring Boot, MSA, AWS, Docker, CI/CD, AI(RAG)",
      "최종 프로젝트: PMart (MSA 퀵 이커머스)",
      "우수한 성적으로 표창장 수상, 전 과정 출석 개근상 수상",
    ],
  },
  {
    title: "디지털콘텐츠학부 (공학계열)",
    org: "동서대학교",
    period: "2016.02 – 2021.02",
    details: ["게임네트워크프로그래밍: TCP/UDP 서버-클라이언트 대전 게임 구현", "2019 DSU LINC+ 캡스톤디자인 페어 장려상"],
  },
];

export const career: TimelineItem[] = [
  {
    title: "개발팀 · 풀스택 (C#, MS-SQL, DevExpress)",
    org: "비트정보기술",
    period: "2022.01 – 2024.04",
    details: [
      "전진산업 생산·출하·재고·발주 관리 시스템 마이그레이션 (VB → C#, 화면 재설계, 쿼리 최적화)",
      "근수산업 매출·자재·회계 관리 시스템 마이그레이션",
      "광신기계 품목별 입출고관리 시스템 개발, 검수확인서 출력 개선",
      "현우 사무용품 신청서 시스템 개선",
      "협성히스코 증명서 발급 및 발주 관리 시스템 유지보수",
    ],
  },
  {
    title: "개발팀 · 앱/서버 (Java, Android)",
    org: "포커스인포",
    period: "2021.04 – 2021.11",
    details: [
      "필리핀 교통카드 시스템: 승객/버스 앱, 결제·충전 API, DB 설계",
      "삼일테크 장비 모니터링: 데이터 수집 서버, API, 모니터링 앱",
      "광안대교 톨게이트 매니저 단말기 앱 레이아웃",
    ],
  },
];

export const certificates = [
  { title: "동성인재개발교육원 우수 성적 표창장", date: "2026.12" },
  { title: "동성인재개발교육원 개근상", date: "2026.12" },
  { title: "정보처리기사", date: "2024.12" },
  { title: "DSU LINC+ 캡스톤디자인 페어 장려상", date: "2019.11" },
  { title: "아이디어 해커톤 우수상", date: "2018.10" },
];

export const blog = {
  name: "點點",
  href: "https://waydd.tistory.com/",
  description: "Spring, JPA, JavaScript, CS와 알고리즘을 기록하는 기술 블로그",
  tags: ["Spring", "JPA", "JavaScript", "CS", "Problem Solving"],
};
