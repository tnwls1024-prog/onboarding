import { format, subMonths } from 'date-fns';
import { Milestone, DiagnosisType } from './types';

export const INITIAL_USER_INFO = {
  name: '',
  department: '',
  hireDate: format(subMonths(new Date(), 3), 'yyyy-MM-dd'),
};

export const INITIAL_MILESTONES: Milestone[] = [
  {
    id: 1,
    label: 'Day 1',
    score: 5,
    comment: '',
    focus: '첫인상 (First Impression)',
    placeholder: '환영 경험, 오리엔테이션의 명확성, 첫날의 설렘과 불안함에 대해 적어주세요.',
  },
  {
    id: 2,
    label: 'Month 1',
    score: 5,
    comment: '',
    focus: '적응기 (Adjustment Phase)',
    placeholder: 'OJT 품질, 버디/멘토와의 상호작용, 역할의 명확성, 초기 장벽에 대해 적어주세요.',
  },
  {
    id: 3,
    label: 'Month 3',
    score: 5,
    comment: '',
    focus: '통합기 (Integration)',
    placeholder: '업무 자율성, 심리적 안전감, 팀 본딩, 회사 비전과의 정렬에 대해 적어주세요.',
  },
];

export const DIAGNOSIS_ARCHETYPES: Record<string, DiagnosisType> = {
  RISING: {
    type: 'RISING',
    title: '우상향형 (Rising Growth)',
    description: '조직에 안정적으로 적응하며 성장을 거듭하고 있습니다. 현재의 긍정적인 동력을 유지하며 주도적인 기여를 모색해보세요.',
    color: 'text-emerald-600 bg-emerald-50 border-emerald-200',
    icon: 'TrendingUp',
  },
  FALLING: {
    type: 'FALLING',
    title: '지속 하향형 (Falling Warning)',
    description: '초기 기대에 비해 현재 어려움을 겪고 있을 수 있습니다. 번아웃이나 부적응 요인을 점검하고 리더와의 면담을 권장합니다.',
    color: 'text-rose-600 bg-rose-50 border-rose-200',
    icon: 'AlertCircle',
  },
  U_SHAPED: {
    type: 'U_SHAPED',
    title: 'U자형 반등 패턴 (U-Shaped Recovery)',
    description: '1개월 차의 고비를 잘 넘기고 회복 탄력성을 보여주고 있습니다. 힘든 시기를 극복한 경험을 성장의 밑거름으로 삼으세요.',
    color: 'text-indigo-600 bg-indigo-50 border-indigo-200',
    icon: 'RefreshCw',
  },
  INVERTED_U: {
    type: 'INVERTED_U',
    title: '역U자형 패턴 (Inverted U-Shape Warning)',
    description: '초기의 높은 의욕이 다소 꺾인 상태일 수 있습니다. 현재의 정체 요인을 파악하고 다시 동기를 부여할 수 있는 지점을 찾아보세요.',
    color: 'text-amber-600 bg-amber-50 border-amber-200',
    icon: 'TrendingDown',
  },
  STABLE: {
    type: 'STABLE',
    title: '안정 균형형 (Stable Balance)',
    description: '큰 기복 없이 조직에 차분하게 녹아들고 있습니다. 급격한 변화보다는 꾸준한 성과와 관계 형성에 집중하고 계시네요.',
    color: 'text-slate-600 bg-slate-50 border-slate-200',
    icon: 'Minus',
  },
  COMPLEX: {
    type: 'COMPLEX',
    title: '복합 변동형 (Complex Dynamic)',
    description: '다양한 환경 변화에 민감하게 반응하며 적응 중입니다. 안정화가 필요한 영역이 무엇인지 우선순위를 정해 해결해보세요.',
    color: 'text-violet-600 bg-violet-50 border-violet-200',
    icon: 'Activity',
  },
};
