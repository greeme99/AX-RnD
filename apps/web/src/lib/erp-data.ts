import type { LucideIcon } from 'lucide-react';
import {
  Banknote,
  BarChart3,
  Boxes,
  Building2,
  Calculator,
  ClipboardCheck,
  Factory,
  FileBarChart2,
  PackageSearch,
  ReceiptText,
  ShoppingCart,
  Truck,
  Users,
  Warehouse,
} from 'lucide-react';

export type ErpStatus = 'normal' | 'watch' | 'risk';

export interface ErpMetric {
  label: string;
  value: string;
  sub: string;
  icon: LucideIcon;
  color: string;
}

export interface ErpModule {
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
  color: string;
  summary: string;
  metrics: ErpMetric[];
  records: Array<Record<string, string>>;
  columns: string[];
}

export const erpMetrics: ErpMetric[] = [
  { label: '월 매출', value: '12.8억', sub: '전월 대비 +8.4%', icon: Banknote, color: 'bg-emerald-600' },
  { label: '수주 잔량', value: '148건', sub: '납기 임박 12건', icon: ClipboardCheck, color: 'bg-indigo-600' },
  { label: '구매 요청', value: '37건', sub: '승인 대기 9건', icon: ShoppingCart, color: 'bg-amber-600' },
  { label: '재고 회전율', value: '4.7회', sub: '안전재고 미달 6품목', icon: Warehouse, color: 'bg-cyan-600' },
  { label: '생산 달성률', value: '92%', sub: '3개 라인 가동 중', icon: Factory, color: 'bg-violet-600' },
  { label: '미수금', value: '1.9억', sub: '30일 초과 4건', icon: ReceiptText, color: 'bg-rose-600' },
  { label: '출하 대기', value: '24건', sub: '오늘 출하 11건', icon: Truck, color: 'bg-blue-600' },
  { label: '인력 현황', value: '186명', sub: '근태 예외 5건', icon: Users, color: 'bg-slate-600' },
];

export const erpModules: ErpModule[] = [
  {
    title: '영업 관리',
    description: '견적, 수주, 매출, 거래처별 채권을 한 화면에서 관리합니다.',
    icon: BarChart3,
    href: '/sales',
    color: 'bg-emerald-600',
    summary: '수주부터 매출 확정까지 영업 파이프라인을 추적합니다.',
    columns: ['문서번호', '거래처', '금액', '상태', '납기'],
    metrics: [
      { label: '이번 달 수주', value: '6.4억', sub: '목표 대비 81%', icon: ClipboardCheck, color: 'bg-emerald-600' },
      { label: '견적 전환율', value: '43%', sub: '전주 대비 +3%p', icon: BarChart3, color: 'bg-indigo-600' },
      { label: '납기 임박', value: '12건', sub: '3일 이내', icon: Truck, color: 'bg-amber-600' },
    ],
    records: [
      { 문서번호: 'SO-2026-0712', 거래처: '세광테크', 금액: '84,200,000', 상태: '출하 준비', 납기: '2026-07-12' },
      { 문서번호: 'QT-2026-0331', 거래처: '한일모빌리티', 금액: '126,000,000', 상태: '견적 검토', 납기: '2026-07-18' },
      { 문서번호: 'SO-2026-0710', 거래처: '대영전자', 금액: '39,500,000', 상태: '생산 지시', 납기: '2026-07-15' },
    ],
  },
  {
    title: '구매 관리',
    description: '구매요청, 발주, 입고 예정, 협력사 단가를 통제합니다.',
    icon: ShoppingCart,
    href: '/purchasing',
    color: 'bg-amber-600',
    summary: 'MRP와 현장 요청을 기준으로 구매 우선순위를 정렬합니다.',
    columns: ['요청번호', '품목', '협력사', '상태', '입고예정'],
    metrics: [
      { label: '발주 금액', value: '3.1억', sub: '이번 달 누계', icon: ShoppingCart, color: 'bg-amber-600' },
      { label: '승인 대기', value: '9건', sub: '구매팀 검토', icon: ClipboardCheck, color: 'bg-indigo-600' },
      { label: '입고 지연', value: '4건', sub: '납기 재확인 필요', icon: Truck, color: 'bg-rose-600' },
    ],
    records: [
      { 요청번호: 'PR-2026-0448', 품목: '컨트롤 PCB', 협력사: 'DK부품', 상태: '승인 대기', 입고예정: '2026-07-13' },
      { 요청번호: 'PO-2026-0317', 품목: '알루미늄 하우징', 협력사: '우진정밀', 상태: '발주 완료', 입고예정: '2026-07-17' },
      { 요청번호: 'PO-2026-0324', 품목: '전원 모듈', 협력사: '파워원', 상태: '입고 지연', 입고예정: '2026-07-11' },
    ],
  },
  {
    title: '재고 관리',
    description: '창고별 현재고, 안전재고, 예약재고, 이동 이력을 관리합니다.',
    icon: Boxes,
    href: '/inventory',
    color: 'bg-cyan-600',
    summary: '품목별 가용재고와 결품 위험을 실시간으로 확인합니다.',
    columns: ['품목코드', '품목명', '창고', '가용재고', '상태'],
    metrics: [
      { label: '전체 품목', value: '2,418', sub: '활성 품목', icon: PackageSearch, color: 'bg-cyan-600' },
      { label: '안전재고 미달', value: '6품목', sub: '자동 발주 후보', icon: Warehouse, color: 'bg-rose-600' },
      { label: '재고 금액', value: '18.6억', sub: '전월 대비 -2.1%', icon: Banknote, color: 'bg-emerald-600' },
    ],
    records: [
      { 품목코드: 'MAT-10482', 품목명: 'SMPS Assy', 창고: 'A-01', 가용재고: '184', 상태: '정상' },
      { 품목코드: 'MAT-00941', 품목명: 'MCU Board', 창고: 'B-03', 가용재고: '12', 상태: '안전재고 미달' },
      { 품목코드: 'PKG-00018', 품목명: 'Export Box', 창고: 'P-02', 가용재고: '940', 상태: '정상' },
    ],
  },
  {
    title: '생산 관리',
    description: '생산계획, 작업지시, 공정 진행률, 실적을 관리합니다.',
    icon: Factory,
    href: '/production',
    color: 'bg-violet-600',
    summary: '라인별 계획 대비 실적과 병목 공정을 추적합니다.',
    columns: ['작업지시', '제품', '라인', '진행률', '상태'],
    metrics: [
      { label: '생산 달성률', value: '92%', sub: '일일 계획 기준', icon: Factory, color: 'bg-violet-600' },
      { label: '진행 작업', value: '18건', sub: '3개 라인', icon: ClipboardCheck, color: 'bg-indigo-600' },
      { label: '품질 보류', value: '2건', sub: '검사 대기', icon: Boxes, color: 'bg-amber-600' },
    ],
    records: [
      { 작업지시: 'WO-2026-0814', 제품: 'AX Controller A2', 라인: 'L1', 진행률: '76%', 상태: '진행 중' },
      { 작업지시: 'WO-2026-0815', 제품: 'AX Sensor Hub', 라인: 'L2', 진행률: '41%', 상태: '자재 대기' },
      { 작업지시: 'WO-2026-0816', 제품: 'Power Module X', 라인: 'L3', 진행률: '100%', 상태: '검사 대기' },
    ],
  },
  {
    title: '회계 / 자금',
    description: '매출채권, 매입채무, 비용, 자금 흐름을 관리합니다.',
    icon: Calculator,
    href: '/finance',
    color: 'bg-blue-600',
    summary: '전표 처리와 월 마감 지표를 한곳에서 확인합니다.',
    columns: ['전표번호', '구분', '거래처', '금액', '상태'],
    metrics: [
      { label: '매출채권', value: '7.2억', sub: '회수 예정 포함', icon: ReceiptText, color: 'bg-blue-600' },
      { label: '매입채무', value: '3.8억', sub: '이번 달 지급 예정', icon: Banknote, color: 'bg-amber-600' },
      { label: '미결 전표', value: '21건', sub: '승인 필요', icon: FileBarChart2, color: 'bg-rose-600' },
    ],
    records: [
      { 전표번호: 'JV-2026-1102', 구분: '매출', 거래처: '세광테크', 금액: '84,200,000', 상태: '확정' },
      { 전표번호: 'AP-2026-0733', 구분: '매입', 거래처: 'DK부품', 금액: '22,400,000', 상태: '지급 예정' },
      { 전표번호: 'EX-2026-0189', 구분: '경비', 거래처: '내부', 금액: '1,840,000', 상태: '승인 대기' },
    ],
  },
  {
    title: '인사 / 근태',
    description: '조직, 근태, 휴가, 인력 배치와 권한을 관리합니다.',
    icon: Users,
    href: '/hr',
    color: 'bg-slate-600',
    summary: '부서별 인원과 근태 예외를 운영 관점에서 확인합니다.',
    columns: ['사번', '이름', '부서', '근태상태', '권한'],
    metrics: [
      { label: '임직원', value: '186명', sub: '활성 사용자', icon: Users, color: 'bg-slate-600' },
      { label: '근태 예외', value: '5건', sub: '확인 필요', icon: ClipboardCheck, color: 'bg-amber-600' },
      { label: '권한 요청', value: '3건', sub: '관리자 승인', icon: Building2, color: 'bg-indigo-600' },
    ],
    records: [
      { 사번: 'E-1048', 이름: '김민준', 부서: '영업팀', 근태상태: '정상', 권한: 'Sales Manager' },
      { 사번: 'E-1182', 이름: '박서연', 부서: '구매팀', 근태상태: '휴가', 권한: 'Buyer' },
      { 사번: 'E-1217', 이름: '이도윤', 부서: '생산팀', 근태상태: '연장근무', 권한: 'Production Lead' },
    ],
  },
];

export function findErpModule(href: string) {
  return erpModules.find((module) => module.href === href);
}
