// ========== 医院端 模拟数据 ==========

export interface ReferralReceiveItem {
  id: number;
  studentName: string;
  className: string;
  schoolName: string;
  submitTime: string;
  reason: string;
  urgency: '紧急' | '一般';
  status: '待接收' | '已接收' | '已预约' | '已接诊' | '已完成';
  materials: {
    basicInfo: boolean;
    riskDescription: boolean;
    teacherObservation: boolean;
    parentObservation: boolean;
    counselorAssessment: boolean;
    schoolSupport: boolean;
    parentComm: boolean;
    highRiskFlags: string[];
  };
  summary: string;
}

export const referralReceives: ReferralReceiveItem[] = [
  {
    id: 1, studentName: '小明', className: '高二(3)班', schoolName: '延庆一中',
    submitTime: '2025-05-08 15:30', reason: '持续情绪低落伴消极表达，PHQ-9得分16分，存在自杀意念风险',
    urgency: '紧急', status: '待接收',
    materials: { basicInfo: true, riskDescription: true, teacherObservation: true, parentObservation: false, counselorAssessment: true, schoolSupport: true, parentComm: true, highRiskFlags: ['自杀意念', '情绪持续低落'] },
    summary: '学生近期多次表达"不想活了"，班主任观察到上课趴桌、交流减少、独来独往。心理老师已进行初步评估，建议转介精神科进一步评估。',
  },
  {
    id: 2, studentName: '小刚', className: '高二(3)班', schoolName: '延庆一中',
    submitTime: '2025-05-07 10:00', reason: '疑似自伤行为，情绪波动大，需专业评估',
    urgency: '紧急', status: '已接收',
    materials: { basicInfo: true, riskDescription: true, teacherObservation: true, parentObservation: true, counselorAssessment: true, schoolSupport: true, parentComm: true, highRiskFlags: ['自伤行为', '情绪波动'] },
    summary: '体育课发现手臂疑似自伤痕迹，心理老师已启动危机处置。家长已知情并配合。建议安排尽快接诊评估。',
  },
  {
    id: 3, studentName: '小丽', className: '初三(2)班', schoolName: '延庆二中',
    submitTime: '2025-05-06 14:00', reason: '严重考试焦虑伴躯体症状，GAD-7得分18分',
    urgency: '一般', status: '已预约',
    materials: { basicInfo: true, riskDescription: true, teacherObservation: true, parentObservation: true, counselorAssessment: true, schoolSupport: false, parentComm: true, highRiskFlags: [] },
    summary: '学生考试前出现心悸、失眠、恶心等躯体症状，已影响正常学习和生活。学校心理老师建议进一步评估是否需要药物辅助。',
  },
];

export interface ReferralTicket {
  id: number;
  studentName: string;
  schoolName: string;
  receiveTime: string;
  status: '待接收' | '需补充材料' | '已接收' | '已预约' | '已接诊' | '建议学校随访' | '建议专业评估' | '已结束';
  assignedDoctor: string;
  deadline: string;
  notes: string;
}

export const referralTickets: ReferralTicket[] = [
  { id: 1, studentName: '小明', schoolName: '延庆一中', receiveTime: '2025-05-08', status: '待接收', assignedDoctor: '—', deadline: '2025-05-10', notes: '' },
  { id: 2, studentName: '小刚', schoolName: '延庆一中', receiveTime: '2025-05-07', status: '已接收', assignedDoctor: '王医生', deadline: '2025-05-09', notes: '已安排5月9日上午接诊' },
  { id: 3, studentName: '小丽', schoolName: '延庆二中', receiveTime: '2025-05-06', status: '已预约', assignedDoctor: '李医生', deadline: '2025-05-08', notes: '5月8日下午2点门诊' },
  { id: 4, studentName: '小强', schoolName: '延庆一中', receiveTime: '2025-05-05', status: '建议学校随访', assignedDoctor: '王医生', deadline: '—', notes: '接诊评估后建议学校加强心理支持和随访，暂不需要药物治疗' },
];

export interface CaseConsultation {
  id: number;
  studentName: string;
  schoolName: string;
  participants: string[];
  date: string;
  mode: '线上' | '线下';
  status: '待安排' | '已安排' | '已完成';
  topics: string[];
  summary: string;
}

export const caseConsultations: CaseConsultation[] = [
  {
    id: 1, studentName: '小明', schoolName: '延庆一中',
    participants: ['学校心理老师-张老师', '班主任-王老师', '家长-小明母亲', '医院-王医生'],
    date: '2025-05-12', mode: '线下', status: '已安排',
    topics: ['学生当前主要困扰', '学校观察到的行为变化', '家庭观察到的状态变化', '是否需要进一步医学评估', '返校后的支持建议'],
    summary: '',
  },
  {
    id: 2, studentName: '小刚', schoolName: '延庆一中',
    participants: ['学校心理老师-张老师', '医院-李医生'],
    date: '2025-05-09', mode: '线上', status: '待安排',
    topics: ['自伤风险评估', '家庭配合情况', '是否需要住院治疗'],
    summary: '',
  },
];

export interface CrisisCollaboration {
  id: number;
  studentName: string;
  schoolName: string;
  triggerTime: string;
  riskType: string;
  schoolActions: string[];
  hospitalAdvice: string;
  status: '协同中' | '已完成';
}

export const crisisCollaborations: CrisisCollaboration[] = [
  {
    id: 1, studentName: '小刚', schoolName: '延庆一中',
    triggerTime: '2025-05-07 10:00', riskType: '自伤风险',
    schoolActions: ['已确认学生安全', '已联系家长到校', '心理老师已进行紧急面谈', '班主任已进行临时看护'],
    hospitalAdvice: '建议尽快安排专业评估，家长需24小时看护，避免学生独处。如出现急性风险请立即送急诊。',
    status: '协同中',
  },
];

export interface ReturnSupportPlan {
  id: number;
  studentName: string;
  schoolName: string;
  dischargeDate: string;
  returnDate: string;
  suggestions: string[];
  schoolFollowUp: string;
}

export const returnSupportPlans: ReturnSupportPlan[] = [
  {
    id: 1, studentName: '小强', schoolName: '延庆一中',
    dischargeDate: '2025-04-20', returnDate: '2025-04-25',
    suggestions: [
      '返校初期减少学业压力和考试刺激',
      '班主任重点关注但不公开点名',
      '避免在全班面前批评',
      '安排每周一次心理老师谈心',
      '家长需持续观察睡眠和情绪',
      '安排一名信任的同伴支持',
      '设置每两周一次随访',
    ],
    schoolFollowUp: '已按建议执行，学生状态逐步稳定',
  },
];

export interface HospitalResource {
  id: number;
  type: string;
  name: string;
  description: string;
  contact: string;
  available: boolean;
}

export const hospitalResources: HospitalResource[] = [
  { id: 1, type: '合作机构', name: '延庆区精神病医院', description: '提供专业精神卫生服务，包括门诊、住院、心理治疗', contact: '010-6914****', available: true },
  { id: 2, type: '合作机构', name: '北京大学第六医院', description: '国家级精神卫生专科医院，提供疑难个案会诊', contact: '010-6272****', available: true },
  { id: 3, type: '专家资源', name: '王医生', description: '副主任医师，擅长青少年情绪障碍诊疗', contact: '转诊平台', available: true },
  { id: 4, type: '热线资源', name: '24小时心理援助热线', description: '面向学生和家长的紧急心理支持', contact: '400-161-9995', available: true },
  { id: 5, type: '流程指引', name: '医校转介流程说明', description: '从学校转介到接诊的完整流程图和注意事项', contact: '平台可下载', available: true },
  { id: 6, type: '科普资源', name: '青少年常见心理问题科普', description: '面向学校和家长的青少年心理健康知识库', contact: '平台可查看', available: true },
];
