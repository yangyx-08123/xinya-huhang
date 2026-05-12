// ========== 医院端 扩展功能 模拟数据 ==========

// ---- 专家排班表 ----

export interface DoctorSchedule {
  id: number;
  doctorName: string;
  title: string;
  specialty: string;
  availableSlots: { date: string; timeSlots: { time: string; available: boolean; maxReferrals: number; currentReferrals: number }[] }[];
  contactInfo: string;
}

export const doctorSchedules: DoctorSchedule[] = [
  {
    id: 1, doctorName: '王医生', title: '副主任医师', specialty: '青少年情绪障碍',
    availableSlots: [
      { date: '2025-05-12', timeSlots: [
        { time: '09:00-09:30', available: true, maxReferrals: 2, currentReferrals: 1 },
        { time: '09:30-10:00', available: true, maxReferrals: 2, currentReferrals: 0 },
        { time: '10:00-10:30', available: false, maxReferrals: 2, currentReferrals: 2 },
        { time: '14:00-14:30', available: true, maxReferrals: 2, currentReferrals: 0 },
      ]},
      { date: '2025-05-13', timeSlots: [
        { time: '09:00-09:30', available: true, maxReferrals: 2, currentReferrals: 0 },
        { time: '14:00-14:30', available: true, maxReferrals: 2, currentReferrals: 0 },
      ]},
      { date: '2025-05-14', timeSlots: [
        { time: '10:00-10:30', available: true, maxReferrals: 2, currentReferrals: 0 },
        { time: '15:00-15:30', available: true, maxReferrals: 2, currentReferrals: 1 },
      ]},
    ],
    contactInfo: '010-6914**** 转 精神科',
  },
  {
    id: 2, doctorName: '李医生', title: '主治医师', specialty: '儿童青少年心理评估',
    availableSlots: [
      { date: '2025-05-12', timeSlots: [
        { time: '14:00-14:30', available: true, maxReferrals: 3, currentReferrals: 0 },
        { time: '14:30-15:00', available: true, maxReferrals: 3, currentReferrals: 1 },
      ]},
      { date: '2025-05-15', timeSlots: [
        { time: '09:00-09:30', available: true, maxReferrals: 3, currentReferrals: 0 },
        { time: '10:00-10:30', available: true, maxReferrals: 3, currentReferrals: 0 },
        { time: '15:00-15:30', available: false, maxReferrals: 3, currentReferrals: 3 },
      ]},
    ],
    contactInfo: '010-6914**** 转 心理门诊',
  },
  {
    id: 3, doctorName: '刘医生', title: '主任医师', specialty: '精神科疑难会诊',
    availableSlots: [
      { date: '2025-05-16', timeSlots: [
        { time: '09:00-10:00', available: true, maxReferrals: 1, currentReferrals: 0 },
        { time: '14:00-15:00', available: true, maxReferrals: 1, currentReferrals: 1 },
      ]},
    ],
    contactInfo: '010-6914**** 转 专家门诊',
  },
];

// ---- 转介统计分析 ----

export interface ReferralStats {
  totalThisMonth: number;
  totalGrowth: number;
  avgResponseTime: string;
  avgResponseImprovement: string;
  completionRate: number;
  bySchool: { school: string; count: number }[];
  byReason: { reason: string; count: number }[];
  byUrgency: { level: string; count: number; color: string }[];
  monthlyTrend: { month: string; received: number; completed: number; pending: number }[];
  byStatus: { status: string; count: number }[];
}

export const referralStats: ReferralStats = {
  totalThisMonth: 12,
  totalGrowth: 20,
  avgResponseTime: '4.2小时',
  avgResponseImprovement: '缩短35%',
  completionRate: 85,
  bySchool: [
    { school: '延庆一中', count: 6 },
    { school: '延庆二中', count: 3 },
    { school: '延庆三中', count: 2 },
    { school: '延庆实验中学', count: 1 },
  ],
  byReason: [
    { reason: '自伤/自杀风险', count: 4 },
    { reason: '严重焦虑/抑郁', count: 3 },
    { reason: '情绪行为异常', count: 2 },
    { reason: '学业压力伴躯体症状', count: 2 },
    { reason: '校园暴力创伤', count: 1 },
  ],
  byUrgency: [
    { level: '紧急', count: 5, color: 'bg-red-500' },
    { level: '一般', count: 7, color: 'bg-yellow-500' },
  ],
  monthlyTrend: [
    { month: '1月', received: 8, completed: 7, pending: 1 },
    { month: '2月', received: 6, completed: 5, pending: 1 },
    { month: '3月', received: 10, completed: 8, pending: 2 },
    { month: '4月', received: 12, completed: 10, pending: 2 },
    { month: '5月', received: 12, completed: 9, pending: 3 },
  ],
  byStatus: [
    { status: '已完成', count: 48 },
    { status: '进行中', count: 8 },
    { status: '待接收', count: 3 },
    { status: '已退回', count: 1 },
  ],
};
