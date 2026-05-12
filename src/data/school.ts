// ========== 学校端 模拟数据 ==========

// ---- 班主任端 ----

export interface StudentReportItem {
  id: number;
  studentName: string;
  className: string;
  grade: string;
  reportTime: string;
  reportMethod: '语音上报' | '手动填表';
  urgency: '红色关注' | '黄色关注' | '绿色正常';
  status: '待查看' | '已查看' | '已联系班主任' | '已与学生谈话' | '已联系家长' | '已设置随访' | '已完成';
  summary: string;
  emotions?: string[];
  behaviors?: string[];
  highRiskSignals?: string[];
  teacherNote?: string;
  counselorFeedback?: string;
}

export const studentReports: StudentReportItem[] = [
  {
    id: 1,
    studentName: '小明',
    className: '高二(3)班',
    grade: '高二',
    reportTime: '2025-05-08 14:30',
    reportMethod: '语音上报',
    urgency: '红色关注',
    status: '已与学生谈话',
    summary: '上课总是趴着，最近不和同学说话，昨天说过"不想活了"',
    emotions: ['情绪低落', '消极表达'],
    behaviors: ['上课趴桌', '交流减少', '独来独往'],
    highRiskSignals: ['出现"不想活了"等表达'],
    teacherNote: '已连续3天观察到异常，建议心理老师介入',
    counselorFeedback: '已安排下午面谈，初步评估为中度抑郁倾向，建议家校沟通',
  },
  {
    id: 2,
    studentName: '小红',
    className: '初二(1)班',
    grade: '初二',
    reportTime: '2025-05-07 09:15',
    reportMethod: '手动填表',
    urgency: '黄色关注',
    status: '已联系家长',
    summary: '最近两周频繁请假，作业拖延严重，上课经常走神',
    emotions: ['焦虑紧张'],
    behaviors: ['频繁请假', '作业拖延', '注意力下降'],
    teacherNote: '家长反映最近在家也经常失眠，建议关注',
    counselorFeedback: '已约谈学生，了解到考试压力较大，建议加入考试减压团辅',
  },
  {
    id: 3,
    studentName: '小刚',
    className: '高二(3)班',
    grade: '高二',
    reportTime: '2025-05-06 16:00',
    reportMethod: '语音上报',
    urgency: '红色关注',
    status: '已联系家长',
    summary: '最近手臂有疑似自伤痕迹，被同学发现后情绪激动',
    emotions: ['烦躁易怒', '情绪波动大'],
    behaviors: ['遮盖手臂', '不愿交流'],
    highRiskSignals: ['疑似自伤痕迹'],
    teacherNote: '体育课换衣服时被同学发现，已单独谈话但学生不愿多说',
    counselorFeedback: '已启动危机处置流程，联系家长并建议转介医院评估',
  },
  {
    id: 4,
    studentName: '小花',
    className: '初三(5)班',
    grade: '初三',
    reportTime: '2025-05-05 11:00',
    reportMethod: '手动填表',
    urgency: '黄色关注',
    status: '已查看',
    summary: '最近考试成绩明显下滑，经常独来独往',
    emotions: ['情绪低落'],
    behaviors: ['成绩波动', '独来独往'],
    teacherNote: '期中考后变化明显，建议关注',
  },
  {
    id: 5,
    studentName: '小华',
    className: '高一(2)班',
    grade: '高一',
    reportTime: '2025-05-08 08:30',
    reportMethod: '语音上报',
    urgency: '绿色正常',
    status: '待查看',
    summary: '最近上课状态恢复，主动参与班级活动',
    emotions: ['状态改善'],
    behaviors: ['积极参与', '主动交流'],
    teacherNote: '前两周关注的厌学倾向已明显改善',
  },
];

export interface ClassOverview {
  className: string;
  totalStudents: number;
  emotionCheckinRate: number;
  mainStressors: { type: string; count: number }[];
  activityParticipation: number;
  pendingObservations: number;
  suggestedTheme: string;
}

export const classOverviews: ClassOverview[] = [
  {
    className: '高二(3)班',
    totalStudents: 42,
    emotionCheckinRate: 78,
    mainStressors: [
      { type: '学习压力', count: 18 },
      { type: '考试焦虑', count: 12 },
      { type: '同伴关系', count: 6 },
      { type: '亲子冲突', count: 4 },
    ],
    activityParticipation: 65,
    pendingObservations: 3,
    suggestedTheme: '考前减压与情绪管理',
  },
  {
    className: '初二(1)班',
    totalStudents: 45,
    emotionCheckinRate: 82,
    mainStressors: [
      { type: '同伴关系', count: 15 },
      { type: '学习压力', count: 10 },
      { type: '睡眠问题', count: 8 },
    ],
    activityParticipation: 72,
    pendingObservations: 1,
    suggestedTheme: '人际沟通与反欺凌教育',
  },
];

export interface TeacherTask {
  id: number;
  title: string;
  studentName: string;
  type: string;
  deadline: string;
  status: '待完成' | '已完成';
  description: string;
}

export const teacherTasks: TeacherTask[] = [
  { id: 1, title: '课堂状态观察', studentName: '小明', type: '观察任务', deadline: '2025-05-11', status: '待完成', description: '未来3天观察学生课堂状态和与同学互动情况' },
  { id: 2, title: '协助家校沟通', studentName: '小刚', type: '家校协同', deadline: '2025-05-10', status: '待完成', description: '协助联系家长到校沟通学生近期状态' },
  { id: 3, title: '活动参与提醒', studentName: '小红', type: '活动提醒', deadline: '2025-05-09', status: '已完成', description: '提醒学生参加本周四的考试减压团辅' },
  { id: 4, title: '学习状态记录', studentName: '小花', type: '观察任务', deadline: '2025-05-12', status: '待完成', description: '记录学生本周课堂参与和学习状态' },
];

// ---- 心理老师端 ----

export interface RiskBoardItem {
  id: number;
  studentName: string;
  className: string;
  grade: string;
  riskLevel: '红色关注' | '黄色关注' | '绿色正常';
  sources: string[];
  recentChanges: string;
  aiSummary: string;
  lastUpdate: string;
}

export const riskBoardItems: RiskBoardItem[] = [
  {
    id: 1, studentName: '小明', className: '高二(3)班', grade: '高二',
    riskLevel: '红色关注',
    sources: ['班主任上报', '情绪状态确认', '树洞高危表达'],
    recentChanges: '近3天情绪持续低落，出现消极言论',
    aiSummary: '学生近期出现"不想活了"等表达，班主任已上报。睡眠和活动量数据同步异常，建议心理老师尽快介入评估。',
    lastUpdate: '2025-05-08 15:00',
  },
  {
    id: 2, studentName: '小刚', className: '高二(3)班', grade: '高二',
    riskLevel: '红色关注',
    sources: ['班主任上报', '同伴守护报告', 'SOS求助'],
    recentChanges: '疑似自伤行为，情绪波动大',
    aiSummary: '体育课发现手臂疑似自伤痕迹，同伴已报告。建议立即启动危机处置流程，联系家长并评估是否需要医院转介。',
    lastUpdate: '2025-05-07 10:00',
  },
  {
    id: 3, studentName: '小红', className: '初二(1)班', grade: '初二',
    riskLevel: '黄色关注',
    sources: ['班主任上报', '心理测评', '睡眠数据异常'],
    recentChanges: '连续2周失眠，焦虑测评分数偏高',
    aiSummary: '学生GAD-7筛查得分12分（中度焦虑），结合班主任上报的频繁请假和作业拖延，建议安排谈心了解情况。',
    lastUpdate: '2025-05-07 09:00',
  },
  {
    id: 4, studentName: '小花', className: '初三(5)班', grade: '初三',
    riskLevel: '黄色关注',
    sources: ['班主任上报', '成绩波动', '活动参与下降'],
    recentChanges: '期中考后成绩明显下滑，活动参与减少',
    aiSummary: '期中考试后出现明显状态变化，可能与学业压力和自我期待有关。建议安排陪伴或询问是否需要支持。',
    lastUpdate: '2025-05-06 11:00',
  },
  {
    id: 5, studentName: '小华', className: '高一(2)班', grade: '高一',
    riskLevel: '绿色正常',
    sources: ['班主任上报（正向）'],
    recentChanges: '状态明显改善，主动参与班级活动',
    aiSummary: '前两周关注的厌学倾向已改善，情绪打卡和活动参与数据均恢复。建议继续保持观察，暂不需要进一步介入。',
    lastUpdate: '2025-05-08 08:30',
  },
];

export interface StudentProfile {
  id: number;
  name: string;
  className: string;
  grade: string;
  gender: string;
  familyContact: string;
  history: string;
  timeline: {
    date: string;
    event: string;
    type: 'assessment' | 'report' | 'counseling' | 'crisis' | 'followup';
  }[];
  assessments: { date: string; type: string; score: string; level: string }[];
  counselingRecords: { date: string; topic: string; summary: string }[];
  followUpRecords: { date: string; method: string; status: string; plan: string }[];
}

export const studentProfiles: StudentProfile[] = [
  {
    id: 1, name: '小明', className: '高二(3)班', grade: '高二', gender: '男',
    familyContact: '母亲：138****5678',
    history: '2024年9月曾因考试焦虑接受过短期咨询，2025年3月班主任上报情绪异常',
    timeline: [
      { date: '2025-05-08', event: '心理老师面谈，评估为中度抑郁倾向', type: 'counseling' },
      { date: '2025-05-08', event: '班主任语音上报：学生说"不想活了"', type: 'report' },
      { date: '2025-05-06', event: '情绪打卡：连续3天选择"低落"', type: 'assessment' },
    ],
    assessments: [
      { date: '2025-04-15', type: 'PHQ-9', score: '16', level: '中度抑郁倾向' },
      { date: '2025-04-15', type: 'GAD-7', score: '10', level: '中度焦虑' },
    ],
    counselingRecords: [
      { date: '2025-05-08 15:00', topic: '情绪状态评估与危机风险排查', summary: '学生自述最近两周学习压力大，和父母关系紧张，睡眠差。否认主动自伤意图，但表示"有时候觉得活着没意思"。已联系家长，建议转介评估。' },
    ],
    followUpRecords: [
      { date: '2025-05-10', method: '面谈', status: '已安排', plan: '评估转介后状态，确认家长配合情况' },
    ],
  },
];

export interface CounselingAppointment {
  id: number;
  studentName: string;
  className: string;
  topic: string;
  urgency: string;
  preferredTime: string;
  status: '待确认' | '已确认' | '已取消' | '已完成';
  aiSummary: string;
}

export const counselingAppointments: CounselingAppointment[] = [
  { id: 1, studentName: '小丽', className: '初三(2)班', topic: '考试焦虑', urgency: '想找老师聊聊', preferredTime: '2025-05-10 16:00', status: '待确认', aiSummary: '学生近期考试焦虑打卡频繁，GAD-7得分9分。建议安排35分钟面谈，重点了解考前压力和应对资源。' },
  { id: 2, studentName: '小强', className: '高二(1)班', topic: '亲子关系', urgency: '最近有点难受', preferredTime: '2025-05-09 14:00', status: '已确认', aiSummary: '学生近期在树洞多次表达亲子冲突困扰，情绪打卡多为"烦躁"。建议安排面谈了解家庭沟通模式。' },
  { id: 3, studentName: '小美', className: '初二(4)班', topic: '被排挤', urgency: '希望尽快见到老师', preferredTime: '2025-05-08 10:00', status: '已完成', aiSummary: '学生在树洞和同伴守护均有报告，建议优先安排。涉及校园欺凌可能，需谨慎处理。' },
  { id: 4, studentName: '小宇', className: '高一(3)班', topic: '自我怀疑', urgency: '想找老师聊聊', preferredTime: '2025-05-11 15:00', status: '待确认', aiSummary: '学生心理测评显示自尊维度偏低，近期情绪打卡多为低落。建议安排陪伴式谈话，了解自我期待和压力来源。' },
];

export interface CrisisDisposalItem {
  id: number;
  studentName: string;
  className: string;
  triggerSource: string;
  triggerTime: string;
  status: '处置中' | '已完成';
  steps: { step: number; content: string; completed: boolean }[];
}

export const crisisDisposals: CrisisDisposalItem[] = [
  {
    id: 1, studentName: '小刚', className: '高二(3)班',
    triggerSource: '班主任上报（疑似自伤痕迹）+ 同伴守护报告',
    triggerTime: '2025-05-07 10:00',
    status: '处置中',
    steps: [
      { step: 1, content: '确认学生当前位置和安全状态', completed: true },
      { step: 2, content: '通知班主任进行临时看护', completed: true },
      { step: 3, content: '心理老师尽快与学生接触', completed: true },
      { step: 4, content: '联系家长并说明情况', completed: true },
      { step: 5, content: '判断是否需要医院介入', completed: false },
      { step: 6, content: '记录处置过程', completed: false },
      { step: 7, content: '设置后续随访任务', completed: false },
      { step: 8, content: '阶段性复盘和归档', completed: false },
    ],
  },
];

export interface ParentCommunication {
  id: number;
  studentName: string;
  className: string;
  date: string;
  method: '电话' | '面谈' | '微信' | '家访' | '线上会议';
  topic: string;
  summary: string;
  parentFeedback: string;
  parentConfirmed: boolean;
  followUpActions: string[];
  nextContactDate: string;
}

export const parentCommunications: ParentCommunication[] = [
  {
    id: 1, studentName: '小刚', className: '高二(3)班',
    date: '2025-05-07', method: '电话',
    topic: '学生自伤风险通报与家庭配合',
    summary: '向家长说明学生在校出现的自伤痕迹和情绪波动情况，建议家长近期加强陪伴观察，避免批评式沟通。',
    parentFeedback: '家长表示之前未注意到，承诺加强陪伴并配合学校安排',
    parentConfirmed: true,
    followUpActions: ['家长需完成家庭观察记录表', '避免在睡前讨论成绩问题', '如出现高危信号立即联系心理老师'],
    nextContactDate: '2025-05-10',
  },
  {
    id: 2, studentName: '小明', className: '高二(3)班',
    date: '2025-05-08', method: '面谈',
    topic: '学生情绪状态与家校协同支持',
    summary: '家长来校面谈，心理老师介绍学生近期情绪状态和建议支持方案。家长反映家里近期有矛盾，可能影响学生。',
    parentFeedback: '内容基本属实，有补充',
    parentConfirmed: false,
    followUpActions: ['家长参加亲子沟通课程', '每周完成家庭观察', '避免在家庭争执中涉及学生'],
    nextContactDate: '2025-05-15',
  },
];

export interface CounselorReferralItem {
  id: number;
  studentName: string;
  className: string;
  reason: string;
  targetHospital: string;
  status: '待授权' | '已授权' | '已提交' | '已接收' | '已完成';
  parentAuthorized: boolean;
  submitTime: string;
  materials: string[];
}

export const counselorReferrals: CounselorReferralItem[] = [
  {
    id: 1, studentName: '小明', className: '高二(3)班',
    reason: '持续情绪低落伴消极表达，PHQ-9得分16分，存在自杀意念风险，建议转介精神科进一步评估',
    targetHospital: '延庆区精神病医院',
    status: '待授权',
    parentAuthorized: false,
    submitTime: '2025-05-08',
    materials: ['学生基本信息', 'PHQ-9/GAD-7测评结果', '班主任观察摘要', '心理老师评估摘要', '咨询记录'],
  },
];

export interface FollowUpPlan {
  id: number;
  studentName: string;
  className: string;
  planType: string;
  frequency: string;
  startDate: string;
  nextDate: string;
  status: string;
  lastRecord: string;
}

export const followUpPlans: FollowUpPlan[] = [
  { id: 1, studentName: '小明', className: '高二(3)班', planType: '咨询后随访', frequency: '每周一次', startDate: '2025-05-08', nextDate: '2025-05-15', status: '进行中', lastRecord: '2025-05-08 面谈：学生情绪仍偏低，但表示愿意继续接受支持' },
  { id: 2, studentName: '小刚', className: '高二(3)班', planType: '危机后随访', frequency: '每3天一次', startDate: '2025-05-07', nextDate: '2025-05-10', status: '进行中', lastRecord: '2025-05-07 电话联系家长：确认学生安全，家长已加强陪伴' },
  { id: 3, studentName: '小红', className: '初二(1)班', planType: '咨询后随访', frequency: '每2周一次', startDate: '2025-05-01', nextDate: '2025-05-14', status: '进行中', lastRecord: '2025-04-30 加入考试减压团辅，反馈良好' },
];

export interface CounselorActivityItem {
  id: number;
  title: string;
  type: string;
  date: string;
  location: string;
  targetGroup: string;
  participants: number;
  maxParticipants: number;
  status: string;
  feedback: string;
}

export const counselorActivities: CounselorActivityItem[] = [
  { id: 1, title: '考试减压团辅', type: '团体辅导', date: '2025-05-09', location: '心理活动室', targetGroup: '高二年级', participants: 12, maxParticipants: 15, status: '报名中', feedback: '' },
  { id: 2, title: '情绪管理工作坊', type: '心理活动', date: '2025-05-12', location: '多功能厅', targetGroup: '初二年级', participants: 25, maxParticipants: 30, status: '报名中', feedback: '' },
  { id: 3, title: '生命教育主题班会', type: '主题活动', date: '2025-05-15', location: '各班教室', targetGroup: '全校', participants: 0, maxParticipants: 0, status: '筹备中', feedback: '' },
];

// ---- 学校管理端 ----

export interface AdminDashboardData {
  totalStudents: number;
  assessmentCompletionRate: number;
  emotionCheckinRate: number;
  highRiskRatio: number;
  teacherReportCount: number;
  counselingCount: number;
  parentCommCount: number;
  activityCount: number;
  referralCount: number;
  followUpCount: number;
  pendingHighRiskCases: number;
  riskDistribution: { level: string; count: number; color: string }[];
  monthlyTrend: { month: string; counseling: number; reports: number; followUps: number }[];
  stressorDistribution: { type: string; count: number }[];
  gradeComparison: { grade: string; riskRate: number; checkinRate: number }[];
}

export const adminDashboardData: AdminDashboardData = {
  totalStudents: 1280,
  assessmentCompletionRate: 92,
  emotionCheckinRate: 76,
  highRiskRatio: 3.2,
  teacherReportCount: 47,
  counselingCount: 156,
  parentCommCount: 38,
  activityCount: 12,
  referralCount: 5,
  followUpCount: 28,
  pendingHighRiskCases: 3,
  riskDistribution: [
    { level: '红色关注', count: 41, color: 'bg-red-500' },
    { level: '黄色关注', count: 128, color: 'bg-yellow-500' },
    { level: '绿色正常', count: 1111, color: 'bg-green-500' },
  ],
  monthlyTrend: [
    { month: '1月', counseling: 120, reports: 35, followUps: 22 },
    { month: '2月', counseling: 98, reports: 28, followUps: 18 },
    { month: '3月', counseling: 145, reports: 42, followUps: 25 },
    { month: '4月', counseling: 156, reports: 47, followUps: 28 },
  ],
  stressorDistribution: [
    { type: '学习压力', count: 320 },
    { type: '考试焦虑', count: 245 },
    { type: '同伴关系', count: 156 },
    { type: '亲子冲突', count: 98 },
    { type: '睡眠问题', count: 87 },
    { type: '自我怀疑', count: 65 },
  ],
  gradeComparison: [
    { grade: '高一', riskRate: 2.8, checkinRate: 80 },
    { grade: '高二', riskRate: 4.1, checkinRate: 72 },
    { grade: '高三', riskRate: 5.2, checkinRate: 68 },
    { grade: '初一', riskRate: 2.1, checkinRate: 82 },
    { grade: '初二', riskRate: 3.5, checkinRate: 76 },
    { grade: '初三', riskRate: 4.8, checkinRate: 70 },
  ],
};

export interface PendingAlert {
  id: number;
  type: string;
  title: string;
  urgency: string;
  overdue: boolean;
  time: string;
}

export const pendingAlerts: PendingAlert[] = [
  { id: 1, type: '红色关注未处理', title: '小明 — 班主任上报未处理', urgency: '高', overdue: false, time: '2小时前' },
  { id: 2, type: '班主任上报超时', title: '小刚 — 上报48小时未处理', urgency: '高', overdue: true, time: '1天前' },
  { id: 3, type: '随访到期提醒', title: '小红 — 两周随访未完成', urgency: '中', overdue: false, time: '3小时前' },
  { id: 4, type: '家校沟通未确认', title: '小明 — 家长未确认沟通记录', urgency: '中', overdue: false, time: '1天前' },
  { id: 5, type: '危机处置未归档', title: '小刚 — 危机处置记录未完成', urgency: '高', overdue: true, time: '2天前' },
];

export interface SchoolResource {
  id: number;
  name: string;
  type: '心理老师' | '咨询室' | '合作医院' | '社区资源' | '高校志愿者';
  status: string;
  details: string;
}

export const schoolResources: SchoolResource[] = [
  { id: 1, name: '张老师', type: '心理老师', status: '可用', details: '专职心理教师，擅长青少年心理咨询和危机干预' },
  { id: 2, name: '李老师', type: '心理老师', status: '可用', details: '兼职心理教师，擅长团体辅导和心理活动设计' },
  { id: 3, name: '咨询室A', type: '咨询室', status: '可预约', details: '周一至周五 8:00-17:00' },
  { id: 4, name: '咨询室B', type: '咨询室', status: '可预约', details: '周一至周五 14:00-18:00' },
  { id: 5, name: '延庆区精神病医院', type: '合作医院', status: '合作中', details: '专业精神卫生服务，提供转介和个案会商' },
  { id: 6, name: '社区心理服务站', type: '社区资源', status: '可用', details: '提供属地跟进和家庭支持服务' },
  { id: 7, name: '北师大心理志愿者团队', type: '高校志愿者', status: '合作中', details: '提供心理活动协助和低风险陪伴服务' },
];
