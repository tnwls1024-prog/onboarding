export interface Milestone {
  id: number;
  label: string;
  score: number;
  comment: string;
  focus: string;
  placeholder: string;
}

export interface UserInfo {
  name: string;
  department: string;
  hireDate: string;
}

export interface DiagnosisType {
  type: string;
  title: string;
  description: string;
  color: string;
  icon: string;
}

export interface AppState {
  user: UserInfo;
  milestones: Milestone[];
}
