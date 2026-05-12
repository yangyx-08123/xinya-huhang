import type { Resident, Task, Alert, Assessment, DoctorReferral, DoctorHotline, TownData, TownCase, PatientDetail } from '../types';

export const doctorDashboardData = {
  totalResidents: 12500,
  highRiskCases: 12,
  mediumRiskCases: 45,
  lowRiskCases: 120,
  pendingTasks: 8,
  referralTasks: 5,
  followUpTasks: 12,
  hotlineTasks: 3,
};

export const doctorTasks: Task[] = [
  { id: 1, type: '随访', patient: '张三', priority: '高', status: '待处理', time: '2小时前' },
  { id: 2, type: '转介', patient: '李四', priority: '中', status: '处理中', time: '4小时前' },
  { id: 3, type: '热线', patient: '王五', priority: '高', status: '待处理', time: '6小时前' },
  { id: 4, type: '评估', patient: '赵六', priority: '中', status: '已分派', time: '8小时前' },
];

export const doctorAlerts: Alert[] = [
  { id: 1, patient: '张三', risk: '高', reason: '情绪极度低落，有自残倾向', time: '1小时前' },
  { id: 2, patient: '李四', risk: '中', reason: '近期睡眠质量差，情绪波动大', time: '3小时前' },
  { id: 3, patient: '王五', risk: '高', reason: '多次提及生活无意义', time: '5小时前' },
];

export const doctorResidents: Resident[] = [
  { id: 1, name: '张三', age: 32, gender: '男', address: '杏花村', riskLevel: '高', status: '待评估', lastVisit: '2025-01-10' },
  { id: 2, name: '李四', age: 45, gender: '女', address: '桃花镇', riskLevel: '中', status: '处理中', lastVisit: '2025-01-08' },
  { id: 3, name: '王五', age: 28, gender: '男', address: '梨花乡', riskLevel: '高', status: '已分派', lastVisit: '2025-01-05' },
  { id: 4, name: '赵六', age: 56, gender: '女', address: '菊花村', riskLevel: '低', status: '随访中', lastVisit: '2025-01-03' },
  { id: 5, name: '孙七', age: 40, gender: '男', address: '梅花镇', riskLevel: '中', status: '已结案', lastVisit: '2024-12-28' },
];

export const doctorReferrals: DoctorReferral[] = [
  { id: 1, patient: '张三', from: '杏花村卫生室', to: '延庆区精神病医院', reason: '疑似抑郁症', status: '待接收', time: '2025-01-10' },
  { id: 2, patient: '李四', from: '桃花镇卫生院', to: '延庆区精神病医院', reason: '严重焦虑症', status: '已接收', time: '2025-01-09' },
  { id: 3, patient: '王五', from: '梨花乡卫生室', to: '延庆区精神病医院', reason: '自残倾向', status: '处理中', time: '2025-01-08' },
];

export const doctorAssessments: Assessment[] = [
  { id: 1, patient: '张三', score: 85, level: '重度', suggestion: '转介至延庆区精神病医院', status: '待处理' },
  { id: 2, patient: '李四', score: 65, level: '中度', suggestion: '社区随访', status: '处理中' },
  { id: 3, patient: '王五', score: 45, level: '轻度', suggestion: '心理咨询', status: '已完成' },
  { id: 4, patient: '赵六', score: 25, level: '正常', suggestion: '定期筛查', status: '已完成' },
];

export const doctorHotlineRecords: DoctorHotline[] = [
  { id: 1, caller: '张三', phone: '138****8888', time: '2025-01-10 14:30', content: '情绪低落，有自杀倾向', status: '已处理', level: '一级' },
  { id: 2, caller: '李四', phone: '139****9999', time: '2025-01-09 10:15', content: '焦虑不安，无法入睡', status: '处理中', level: '三级' },
  { id: 3, caller: '王五', phone: '137****7777', time: '2025-01-08 16:45', content: '家庭矛盾，情绪波动', status: '已处理', level: '二级' },
];

export const doctorTownsData: TownData[] = [
  { id: 1, name: '百泉街道', riskIndex: 65, screeningCount: 1200, highRiskCount: 15, hotlineCount: 25, referralCount: 8, followUpRate: 85, satisfaction: 90 },
  { id: 2, name: '香水园街道', riskIndex: 72, screeningCount: 1100, highRiskCount: 18, hotlineCount: 32, referralCount: 10, followUpRate: 82, satisfaction: 88 },
  { id: 3, name: '儒林街道', riskIndex: 68, screeningCount: 950, highRiskCount: 12, hotlineCount: 28, referralCount: 7, followUpRate: 88, satisfaction: 92 },
  { id: 4, name: '延庆镇', riskIndex: 78, screeningCount: 1500, highRiskCount: 25, hotlineCount: 35, referralCount: 12, followUpRate: 78, satisfaction: 85 },
  { id: 5, name: '康庄镇', riskIndex: 75, screeningCount: 1300, highRiskCount: 22, hotlineCount: 20, referralCount: 9, followUpRate: 80, satisfaction: 87 },
  { id: 6, name: '八达岭镇', riskIndex: 55, screeningCount: 800, highRiskCount: 8, hotlineCount: 12, referralCount: 4, followUpRate: 90, satisfaction: 95 },
  { id: 7, name: '永宁镇', riskIndex: 70, screeningCount: 1100, highRiskCount: 18, hotlineCount: 18, referralCount: 8, followUpRate: 82, satisfaction: 89 },
  { id: 8, name: '旧县镇', riskIndex: 60, screeningCount: 900, highRiskCount: 10, hotlineCount: 15, referralCount: 5, followUpRate: 85, satisfaction: 91 },
  { id: 9, name: '张山营镇', riskIndex: 58, screeningCount: 850, highRiskCount: 9, hotlineCount: 14, referralCount: 4, followUpRate: 87, satisfaction: 93 },
  { id: 10, name: '四海镇', riskIndex: 62, screeningCount: 600, highRiskCount: 7, hotlineCount: 8, referralCount: 3, followUpRate: 75, satisfaction: 86 },
  { id: 11, name: '千家店镇', riskIndex: 65, screeningCount: 550, highRiskCount: 6, hotlineCount: 7, referralCount: 3, followUpRate: 70, satisfaction: 84 },
  { id: 12, name: '沈家营镇', riskIndex: 52, screeningCount: 880, highRiskCount: 8, hotlineCount: 10, referralCount: 4, followUpRate: 92, satisfaction: 94 },
  { id: 13, name: '大榆树镇', riskIndex: 50, screeningCount: 920, highRiskCount: 7, hotlineCount: 9, referralCount: 3, followUpRate: 95, satisfaction: 96 },
  { id: 14, name: '井庄镇', riskIndex: 53, screeningCount: 850, highRiskCount: 8, hotlineCount: 11, referralCount: 4, followUpRate: 93, satisfaction: 95 },
  { id: 15, name: '大庄科乡', riskIndex: 57, screeningCount: 700, highRiskCount: 6, hotlineCount: 8, referralCount: 3, followUpRate: 88, satisfaction: 92 },
  { id: 16, name: '刘斌堡乡', riskIndex: 63, screeningCount: 650, highRiskCount: 7, hotlineCount: 9, referralCount: 3, followUpRate: 78, satisfaction: 87 },
  { id: 17, name: '香营乡', riskIndex: 59, screeningCount: 750, highRiskCount: 8, hotlineCount: 12, referralCount: 4, followUpRate: 85, satisfaction: 90 },
  { id: 18, name: '珍珠泉乡', riskIndex: 61, screeningCount: 500, highRiskCount: 5, hotlineCount: 6, referralCount: 2, followUpRate: 72, satisfaction: 85 },
];

export const doctorTownCases: Record<string, TownCase[]> = {
  '延庆镇': [
    { id: 1, name: '张三', age: 35, riskLevel: '高', issue: '情绪低落，有自杀倾向', lastUpdate: '2小时前' },
    { id: 2, name: '李四', age: 42, riskLevel: '中', issue: '严重失眠，焦虑', lastUpdate: '4小时前' },
    { id: 3, name: '王五', age: 28, riskLevel: '高', issue: '工作压力大，情绪失控', lastUpdate: '6小时前' },
  ],
  '康庄镇': [
    { id: 1, name: '赵六', age: 50, riskLevel: '高', issue: '退休后抑郁', lastUpdate: '3小时前' },
    { id: 2, name: '孙七', age: 38, riskLevel: '中', issue: '家庭矛盾，情绪波动', lastUpdate: '5小时前' },
  ],
  '永宁镇': [
    { id: 1, name: '周八', age: 45, riskLevel: '高', issue: '慢性病导致情绪问题', lastUpdate: '1小时前' },
    { id: 2, name: '吴九', age: 32, riskLevel: '中', issue: '婚姻问题，焦虑', lastUpdate: '7小时前' },
  ],
};

export const doctorResidentDetail: PatientDetail = {
  id: 1,
  name: '张三',
  age: 32,
  gender: '男',
  address: '延庆区延庆镇杏花村123号',
  riskLevel: '高',
  status: '待随访',
  lastVisit: '2025-01-10',
  phone: '138****8888',
  familyContact: '李四（妻子）',
  familyPhone: '139****9999',
  riskTags: ['抑郁倾向', '自杀风险', '失眠'],
  screeningRecords: [
    { id: 1, date: '2025-01-10', score: 85, level: '重度', suggestion: '转介至延庆区精神病医院' },
    { id: 2, date: '2024-12-05', score: 75, level: '中度', suggestion: '心理干预' },
    { id: 3, date: '2024-11-01', score: 65, level: '中度', suggestion: '定期随访' },
  ],
  hotlineRecords: [
    { id: 1, date: '2025-01-08', issue: '情绪低落，有自杀倾向', status: '已转介' },
    { id: 2, date: '2024-12-20', issue: '失眠严重，情绪波动', status: '已处理' },
  ],
  referralRecords: [
    { id: 1, date: '2025-01-10', from: '延庆镇卫生院', to: '延庆区精神病医院', reason: '疑似抑郁症', status: '已接收' },
    { id: 2, date: '2024-12-15', from: '杏花村卫生室', to: '延庆镇卫生院', reason: '情绪异常', status: '已完成' },
  ],
  followUpRecords: [
    { id: 1, date: '2025-01-05', content: '情绪有所好转，睡眠质量改善', staff: '王医生' },
    { id: 2, date: '2024-12-25', content: '情绪低落，有自杀念头', staff: '李医生' },
    { id: 3, date: '2024-12-10', content: '首次随访，了解基本情况', staff: '张医生' },
  ],
  familyFeedback: [
    { id: 1, date: '2025-01-09', content: '近期情绪波动较大，不愿意与人交流', from: '妻子' },
    { id: 2, date: '2024-12-28', content: '睡眠质量差，经常凌晨醒来', from: '妻子' },
  ],
  communityFeedback: [
    { id: 1, date: '2025-01-07', content: '近期很少参加社区活动，性格变得孤僻', from: '社区工作者' },
    { id: 2, date: '2024-12-20', content: '按时参加社区心理讲座', from: '社区工作者' },
  ],
  schoolFeedback: [],
  moodTrend: [65, 70, 75, 80, 85, 80, 75],
  keyReminders: [
    '定期服用抗抑郁药物',
    '每周进行一次心理疏导',
    '家属需密切关注情绪变化',
    '避免独处，保持社交活动',
  ],
};
