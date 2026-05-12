// ========== 学校端 扩展功能 模拟数据 ==========

// ---- AI 工作助手 ----

export interface AiWorkSummary {
  date: string;
  pendingAlerts: number;
  newReports: number;
  todayAppointments: number;
  followUpsDue: number;
  suggestedFocus: string[];
  recentRiskSummary: string;
  pendingParentConfirmations: number;
  overdueItems: number;
}

export const aiWorkSummary: AiWorkSummary = {
  date: '2025-05-09',
  pendingAlerts: 3,
  newReports: 5,
  todayAppointments: 2,
  followUpsDue: 3,
  suggestedFocus: ['小刚 — 危机处置步骤5-8未完成', '小明 — 转介家长授权待确认', '小红 — 两周未随访'],
  recentRiskSummary: '近7天新增红色关注2人（小明、小刚），黄色关注1人（小红）。主要风险源：自伤行为、自杀意念、考试焦虑。建议优先处理小刚危机流程和小明转介授权。',
  pendingParentConfirmations: 1,
  overdueItems: 2,
};

export interface AiGeneratedItem {
  id: number;
  type: '风险摘要' | '咨询纪要' | '转介材料' | '活动方案' | '工作月报' | '沟通纪要';
  title: string;
  studentName: string;
  createdAt: string;
  status: '草稿' | '待审核' | '已审核';
  preview: string;
}

export const aiGeneratedItems: AiGeneratedItem[] = [
  { id: 1, type: '咨询纪要', title: '小明 5/8 面谈咨询记录', studentName: '小明', createdAt: '2025-05-08 16:00', status: '待审核', preview: '学生自述最近两周学习压力大，和父母关系紧张，睡眠差。否认主动自伤意图，但表示"有时候觉得活着没意思"...' },
  { id: 2, type: '风险摘要', title: '本周新增关注学生摘要', studentName: '小明、小刚', createdAt: '2025-05-09 09:00', status: '草稿', preview: '本周新增红色关注2人。小明：PHQ-9得分16，班主任上报消极言论，树洞高危表达。小刚：班主任上报疑似自伤痕迹，同伴守护报告...' },
  { id: 3, type: '转介材料', title: '小刚 转介材料草稿', studentName: '小刚', createdAt: '2025-05-07 11:00', status: '草稿', preview: '包括学生基本信息、主要风险表现（疑似自伤行为、情绪波动大）、班主任观察摘要、心理老师已开展的支持措施...' },
  { id: 4, type: '活动方案', title: '考试减压团辅方案', studentName: '高二年级', createdAt: '2025-05-06 14:00', status: '已审核', preview: '面向高二年级的考试减压团体辅导方案，包括呼吸放松、认知重评、时间管理和同伴支持四个模块...' },
  { id: 5, type: '工作月报', title: '2025年4月心理工作月报', studentName: '全校', createdAt: '2025-05-01 10:00', status: '已审核', preview: '本月咨询服务156人次，班主任上报47次，家校沟通38次，开展心理活动12场，转介5人，随访28人...' },
  { id: 6, type: '沟通纪要', title: '小刚 家校沟通纪要', studentName: '小刚', createdAt: '2025-05-07 16:00', status: '待审核', preview: '5月7日电话联系家长。向家长说明学生在校出现的自伤痕迹和情绪波动情况，建议近期加强陪伴观察...' },
];

// ---- 批量操作 ----

export interface BatchOperation {
  type: '发送测评' | '导出档案' | '设置随访' | '发送通知' | '导出报告';
  applicableTo: string[];
  description: string;
}

export const batchOperations: BatchOperation[] = [
  { type: '发送测评', applicableTo: ['按年级', '按班级', '按风险等级', '自定义选择'], description: '批量向选定学生发送心理测评问卷（PHQ-9/GAD-7/MSSMHS等）' },
  { type: '导出档案', applicableTo: ['按风险等级', '按年级', '自定义选择'], description: '批量导出选定学生的心理档案摘要（脱敏处理）' },
  { type: '设置随访', applicableTo: ['红色关注', '黄色关注', '转介后学生'], description: '批量设置随访任务，统一配置频率和到期提醒' },
  { type: '发送通知', applicableTo: ['按班级', '按年级', '全体家长'], description: '批量向家长发送通知（活动提醒、家长课堂、配合事项）' },
];

// ---- 数据导出审批 ----

export interface ExportRequest {
  id: number;
  applicant: string;
  role: string;
  exportType: string;
  scope: string;
  reason: string;
  requestTime: string;
  status: '待审批' | '已批准' | '已拒绝';
  approver?: string;
  sensitiveData: boolean;
}

export const exportRequests: ExportRequest[] = [
  { id: 1, applicant: '张老师', role: '心理老师', exportType: '学期心理工作总结', scope: '全校汇总数据', reason: '上级检查需要提交学期心理健康工作材料', requestTime: '2025-05-08 10:00', status: '已批准', approver: '李校长', sensitiveData: false },
  { id: 2, applicant: '王老师', role: '班主任', exportType: '班级学生心理状态概览', scope: '高二(3)班', reason: '家长会需要介绍班级心理状态整体情况', requestTime: '2025-05-09 09:00', status: '待审批', sensitiveData: false },
  { id: 3, applicant: '张老师', role: '心理老师', exportType: '重点学生档案', scope: '红色关注学生（3人）', reason: '转介至延庆区精神病医院，需提交必要材料', requestTime: '2025-05-09 10:00', status: '待审批', sensitiveData: true },
];

// ---- 班级对比排行 ----

export interface ClassRanking {
  rank: number;
  className: string;
  grade: string;
  teacher: string;
  emotionCheckinRate: number;
  activityParticipation: number;
  reportRate: number;
  riskRate: number;
  overallScore: number;
}

export const classRankings: ClassRanking[] = [
  { rank: 1, className: '高一(2)班', grade: '高一', teacher: '刘老师', emotionCheckinRate: 92, activityParticipation: 85, reportRate: 8, riskRate: 1.2, overallScore: 92 },
  { rank: 2, className: '初一(2)班', grade: '初一', teacher: '赵老师', emotionCheckinRate: 88, activityParticipation: 82, reportRate: 6, riskRate: 1.5, overallScore: 88 },
  { rank: 3, className: '初二(1)班', grade: '初二', teacher: '王老师', emotionCheckinRate: 82, activityParticipation: 72, reportRate: 10, riskRate: 3.5, overallScore: 78 },
  { rank: 4, className: '高二(3)班', grade: '高二', teacher: '王老师', emotionCheckinRate: 78, activityParticipation: 65, reportRate: 15, riskRate: 4.1, overallScore: 72 },
  { rank: 5, className: '初三(5)班', grade: '初三', teacher: '陈老师', emotionCheckinRate: 72, activityParticipation: 60, reportRate: 18, riskRate: 4.8, overallScore: 65 },
  { rank: 6, className: '高三(1)班', grade: '高三', teacher: '周老师', emotionCheckinRate: 68, activityParticipation: 55, reportRate: 20, riskRate: 5.2, overallScore: 62 },
];

// ========== 心理测评扩展数据 ==========

export interface AssessmentTask {
  id: number;
  name: string;
  targetType: string;
  targetName: string;
  scales: string[];
  startDate: string;
  deadline: string;
  totalStudents: number;
  completedStudents: number;
  status: '进行中' | '已结束';
}

export const assessmentTasks: AssessmentTask[] = [
  { id: 1, name: '2026年5月学生心理健康测评', targetType: '全校', targetName: '全体学生', scales: ['MSSMHS', 'GAD-7'], startDate: '2026-05-05', deadline: '2026-05-17', totalStudents: 1280, completedStudents: 982, status: '进行中' },
  { id: 2, name: '初二年级焦虑专项测评', targetType: '年级', targetName: '初二年级', scales: ['GAD-7', '考试焦虑量表'], startDate: '2026-04-20', deadline: '2026-05-01', totalStudents: 310, completedStudents: 310, status: '已结束' },
];

export interface AssessmentResultSummary {
  totalAssigned: number;
  completionRate: number;
  incompleteCount: number;
  midConcern: number;
  highConcern: number;
  highRiskFlag: number;
  byScale: { name: string; avgScore: string; concernRate: string }[];
}

export const assessmentResultSummary: AssessmentResultSummary = {
  totalAssigned: 1280, completionRate: 76.8, incompleteCount: 72, midConcern: 14, highConcern: 4, highRiskFlag: 1,
  byScale: [
    { name: 'MSSMHS', avgScore: '62.3', concernRate: '12.5%' },
    { name: 'GAD-7', avgScore: '5.8', concernRate: '8.2%' },
  ],
};

export interface StudentAssessmentRecord {
  id: number;
  studentName: string;
  className: string;
  scale: string;
  date: string;
  score: string;
  level: string;
  previousScore: string;
  trend: 'up' | 'down' | 'stable';
  highRiskItem: boolean;
}

export const studentAssessmentRecords: StudentAssessmentRecord[] = [
  { id: 1, studentName: '小明', className: '高二(3)班', scale: 'PHQ-9', date: '2026-04-15', score: '16', level: '中度抑郁倾向', previousScore: '12', trend: 'up', highRiskItem: true },
  { id: 2, studentName: '小红', className: '初二(1)班', scale: 'GAD-7', date: '2026-05-01', score: '12', level: '中度焦虑', previousScore: '8', trend: 'up', highRiskItem: false },
  { id: 3, studentName: '小刚', className: '高二(3)班', scale: 'MSSMHS', date: '2026-04-15', score: '78', level: '高关注', previousScore: '65', trend: 'up', highRiskItem: true },
  { id: 4, studentName: '小华', className: '高一(2)班', scale: 'PHQ-9', date: '2026-04-15', score: '6', level: '轻度', previousScore: '14', trend: 'down', highRiskItem: false },
];

export interface AssessmentScale {
  id: string;
  name: string;
  fullName: string;
  purpose: string;
  itemCount: number;
  estimatedTime: string;
}

export const availableScales: AssessmentScale[] = [
  { id: 'PHQ-9', name: 'PHQ-9', fullName: '患者健康问卷抑郁量表', purpose: '抑郁情绪筛查', itemCount: 9, estimatedTime: '3分钟' },
  { id: 'GAD-7', name: 'GAD-7', fullName: '广泛性焦虑障碍量表', purpose: '焦虑状态筛查', itemCount: 7, estimatedTime: '2分钟' },
  { id: 'MSSMHS', name: 'MSSMHS', fullName: '中学生心理健康综合筛查', purpose: '心理健康综合筛查', itemCount: 60, estimatedTime: '15分钟' },
  { id: 'CD-RISC', name: '心理韧性量表', fullName: '心理韧性量表', purpose: '保护因素评估', itemCount: 25, estimatedTime: '5分钟' },
  { id: 'SSRS', name: '社会支持量表', fullName: '社会支持评定量表', purpose: '家庭、同伴、学校支持评估', itemCount: 10, estimatedTime: '3分钟' },
  { id: 'TAI', name: '考试焦虑量表', fullName: '考试焦虑量表', purpose: '学业压力识别', itemCount: 20, estimatedTime: '5分钟' },
  { id: 'PSQI', name: '睡眠状况问卷', fullName: '匹兹堡睡眠质量指数', purpose: '睡眠问题筛查', itemCount: 19, estimatedTime: '5分钟' },
];

// ========== 新版风险看板数据 ==========

export interface RiskOverviewCard {
  label: string;
  value: number;
  color: string;
  icon: string;
}

export const riskOverviewCards: RiskOverviewCard[] = [
  { label: '今日待处理', value: 12, color: 'text-blue-600', icon: 'Clock' },
  { label: '红色关注', value: 1, color: 'text-red-600', icon: 'AlertTriangle' },
  { label: '橙色关注', value: 4, color: 'text-orange-600', icon: 'AlertCircle' },
  { label: '黄色关注', value: 18, color: 'text-yellow-600', icon: 'AlertCircle' },
  { label: '新增关注', value: 6, color: 'text-purple-600', icon: 'PlusCircle' },
  { label: '超24小时未处理', value: 2, color: 'text-red-600', icon: 'Clock' },
];

export interface SourceDistribution {
  source: string;
  count: number;
  color: string;
}

export const sourceDistribution: SourceDistribution[] = [
  { source: '智能手表', count: 8, color: 'bg-indigo-500' },
  { source: '心理测评', count: 12, color: 'bg-blue-500' },
  { source: '班主任上报', count: 5, color: 'bg-green-500' },
  { source: '家长观察', count: 3, color: 'bg-yellow-500' },
  { source: '树洞/同伴守护', count: 4, color: 'bg-purple-500' },
  { source: 'SOS/高危条目', count: 1, color: 'bg-red-500' },
];

export interface EnhancedStudentItem {
  id: number;
  studentName: string;
  className: string;
  riskLevel: '红色关注' | '橙色关注' | '黄色关注' | '绿色正常';
  sources: string[];
  triggerIndicators: string;
  durationDays: number;
  status: '待处理' | '待主动了解' | '待查看' | '已处理' | '处理中';
  updatedAt: string;
  details: StudentRiskDetail;
}

export interface StudentRiskDetail {
  watchClues: string[];
  miniProgramClues: string[];
  teacherClues: string[];
  parentClues: string[];
  assessmentClues: string[];
  aiSummary: string;
  suggestedActions: string[];
}

export const enhancedStudentList: EnhancedStudentItem[] = [
  {
    id: 1, studentName: '张同学', className: '初二3班', riskLevel: '橙色关注',
    sources: ['智能手表', '班主任', '小程序'], triggerIndicators: '睡眠不足、活动下降、低互动、预约犹豫',
    durationDays: 14, status: '待主动了解', updatedAt: '今天10:30',
    details: {
      watchClues: ['近14天内有5天睡眠低于5小时', '活动量较个人基线下降34%', '近14天内4次选择"想一个人待会儿"'],
      miniProgramClues: ['2次查看谈心预约入口但未提交', '树洞近7天2次表达"没人理解"'],
      teacherClues: ['近1周观察到课堂沉默、同伴互动减少'],
      parentClues: ['反馈近期睡眠不稳定、亲子沟通减少'],
      assessmentClues: ['MSSMHS多个维度中等关注', '社会支持维度偏低'],
      aiSummary: '该学生近14天出现睡眠不足、活动下降、低互动状态和求助犹豫线索，同时班主任观察到课堂沉默和同伴互动减少。建议心理老师先进行低压力了解，并联系班主任补充观察。',
      suggestedActions: ['发起谈心邀请', '下发班主任观察任务', '联系家长进行家庭观察', '加入随访计划', '标记已处理'],
    },
  },
  {
    id: 2, studentName: '李同学', className: '初一2班', riskLevel: '黄色关注',
    sources: ['心理测评'], triggerIndicators: '焦虑得分升高、睡眠问卷异常',
    durationDays: 7, status: '待查看', updatedAt: '昨天16:20',
    details: {
      watchClues: ['近1周睡眠数据波动'], miniProgramClues: [], teacherClues: [], parentClues: [],
      assessmentClues: ['GAD-7得分较上次升高4分', '睡眠问卷提示入睡困难'],
      aiSummary: '学生近期焦虑测评得分升高，睡眠问卷提示异常。建议联合班主任了解最近学习压力和家庭情况。',
      suggestedActions: ['查看测评详情', '联系班主任了解情况', '设置2周后随访'],
    },
  },
  {
    id: 3, studentName: '王同学', className: '初三5班', riskLevel: '红色关注',
    sources: ['SOS', '树洞'], triggerIndicators: '明确高危表达',
    durationDays: 1, status: '待处理', updatedAt: '今天09:10',
    details: {
      watchClues: ['SOS今日触发一次'], miniProgramClues: ['树洞出现"不想活了"等高危表达'], teacherClues: [], parentClues: [], assessmentClues: [],
      aiSummary: '学生今日触发SOS，同时在树洞出现高危表达。建议立即启动危机处置流程，确认学生安全状态，联系班主任和家长。',
      suggestedActions: ['立即确认学生安全', '启动危机处置流程', '通知班主任临时看护', '联系家长到校', '标记已处理'],
    },
  },
  {
    id: 4, studentName: '赵同学', className: '高二1班', riskLevel: '橙色关注',
    sources: ['心理测评', '智能手表'], triggerIndicators: '抑郁筛查升高、HR/HRV异常、睡眠持续偏少',
    durationDays: 10, status: '处理中', updatedAt: '今天08:00',
    details: {
      watchClues: ['近14天 HRV下降22%', '静息心率连续3天升高12%', '睡眠持续偏少（低于基线20%）'],
      miniProgramClues: ['PHQ-9得分较上次升高5分'], teacherClues: ['未上报'], parentClues: ['未提交观察'],
      assessmentClues: ['PHQ-9得分15，达中度阈值', '心理韧性偏低'],
      aiSummary: '学生近10天出现多个生理指标偏离基线、抑郁筛查得分升高。同时心理韧性偏低。建议尽快安排面谈评估，下发家长观察任务。',
      suggestedActions: ['安排面谈评估', '下发家长观察任务', '联系班主任关注课堂状态', '加入橙色随访计划'],
    },
  },
  {
    id: 5, studentName: '刘同学', className: '初一4班', riskLevel: '黄色关注',
    sources: ['班主任', '家长'], triggerIndicators: '课堂沉默、社交回避、亲子冲突',
    durationDays: 5, status: '待查看', updatedAt: '昨天14:00',
    details: {
      watchClues: ['未配发智能手表'], miniProgramClues: [], teacherClues: ['连续5天课堂沉默、不参与小组讨论', '课间独来独往'],
      parentClues: ['反馈孩子在家不愿说话、多次与父亲争吵'], assessmentClues: ['未参加最近测评'],
      aiSummary: '学生出现课堂社交回避和亲子冲突线索，暂无手表和测评数据。建议心理老师主动了解，并下发测评任务。',
      suggestedActions: ['下发测评任务', '发起谈心', '联系家长了解家庭情况', '设置1周后随访'],
    },
  },
];
