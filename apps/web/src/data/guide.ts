// AX-R&D 사용자 가이드 데이터(E2E 시나리오 · 현장 Playbook · 사용설명서).
import type { GuideBook, GuideScenario, GuideTopic } from '@/components/GuideScreen';

export const RND_SCENARIOS: GuideScenario[] = [
  {
    id: 'RND-E2E-01',
    division: 'R&D 과제·검증',
    title: '과제 등록 → 설계 문서 승인 → 시험·변경 요청 흐름',
    links: [{ label: '대시보드', href: '/dashboard' }, { label: '업무 과제', href: '/projects' }],
    steps: [
      '대시보드에서 활성 R&D 과제와 승인 대기 건수를 확인한다.',
      '업무 과제 상세에서 설계 문서 및 시험 계획을 등록하고 승인 워크플로를 요청한다.',
      '이슈/Risk 및 변경 관리 화면에서 연계 상태를 확인한다.',
    ],
    expected: '승인 이력이 기록되고 프로젝트 상태가 다음 단계로 전이된다.',
    status: '통과',
  },
  {
    id: 'RND-E2E-02',
    division: '기준정보 연계',
    title: 'MDM 품목·거래처 동기화 및 AX 회사코드 정합성',
    links: [{ label: '시스템 설정', href: '/settings' }],
    steps: [
      'MDM(:4010)에서 E2E 품목·거래처를 발행한다.',
      'axplatform DB의 mdm_item_references(18건)·mdm_partner_references(9건)와 회사코드 AX를 확인한다.',
    ],
    expected: 'verify-master-sync.sh 대사에서 R&D 항목이 모두 PASS 한다.',
    status: '통과',
  },
];

export const RND_BOOKS: GuideBook[] = [
  {
    id: 'rnd-field',
    code: 'Playbook-01',
    title: 'AX-R&D 현장 플레이북',
    summary: '신제품 개발(NPI) 과제, 설계 문서 승인, 시험 계획 및 변경 관리 현장 점검 절차입니다.',
    audience: 'R&D PM · 연구원 · 시험 담당자 · 승인자',
    chapters: [
      {
        id: 'rnd-ch-1',
        title: '1. 과제 및 시험 승인 점검',
        intro: '설계 변경과 시험 결과의 추적성을 확인합니다.',
        cases: [
          {
            id: 'RND-PB-01',
            question: '신규 설계 문서와 시험 계획의 승인 및 리스크 등록이 완료되었는가?',
            path: [{ label: '승인 워크플로', href: '/approvals' }, { label: '시험 계획', href: '/tests' }],
            prep: [{ label: '역할', value: 'R&D PM / 연구원' }],
            steps: [
              { text: '업무 과제에서 대상 프로젝트의 설계 문서를 확인한다.' },
              { text: '시험 계획에서 필수 시험 항목 합격 여부를 점검한다.' },
              { text: '변경 관리와 이슈/Risk에 미해결 차단 건이 없는지 확인한다.' },
            ],
            check: '승인 대기 0건 및 시험 합격 확인',
            more: [{ label: 'API 포트', value: '4080 (axplatform)' }],
          },
        ],
      },
    ],
  },
];

export const RND_MANUAL: GuideTopic[] = [
  {
    id: 'rnd-man-1',
    title: 'R&D Hub 메뉴 구성 및 SSO 연동',
    purpose: 'Keycloak SSO 로그인 후 과제·문서·시험·변경·이슈를 통합 관리합니다.',
    links: [{ label: '대시보드', href: '/dashboard' }, { label: '업무 문서', href: '/documents' }],
    steps: [
      '좌측 메뉴 또는 상단 탭으로 대시보드, 과제, 문서, 승인, 시험, 변경, 이슈 화면에 진입한다.',
      '우측 상단 사용자 가이드 버튼으로 E2E 시나리오·플레이북·사용설명서를 새 창에서 확인한다.',
    ],
    terms: [
      { term: 'ECO / ECR', meaning: '설계 변경 요청(ECR) 및 설계 변경 지시(ECO)' },
      { term: 'axplatform', meaning: 'AX-R&D API(:4080)가 사용하는 PostgreSQL 데이터베이스' },
    ],
    knowledge: ['회사코드는 전사 표준 AX(STD-ARC-11)를 사용한다.'],
  },
];
